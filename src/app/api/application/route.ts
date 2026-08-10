import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { prisma } from "@/lib/prisma";
import { applicationSchema } from "@/lib/validation";

const attempts = new Map<
  string,
  {
    count: number;
    expiresAt: number;
  }
>();

function getIp(request: NextRequest) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const current = attempts.get(ip);

  if (!current || current.expiresAt < now) {
    attempts.set(ip, {
      count: 1,
      expiresAt: now + 60 * 60 * 1000,
    });

    return false;
  }

  current.count += 1;
  attempts.set(ip, current);

  return current.count > 5;
}

function requiredEnv(name: string) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
}

function configuredCalendlyUrl() {
  const value = process.env.NEXT_PUBLIC_CALENDLY_URL;
  if (!value) throw new Error("Missing Calendly configuration");

  try {
    const url = new URL(value);
    if (
      url.protocol !== "https:" ||
      url.hostname !== "calendly.com" ||
      url.pathname.includes("your-account")
    ) {
      throw new Error("Invalid Calendly URL");
    }
    return url.toString();
  } catch {
    throw new Error("Invalid Calendly configuration");
  }
}

function smtpConfig() {
  const port = Number(process.env.SMTP_PORT || 587);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("Invalid SMTP port configuration");
  }

  const config = {
    host: requiredEnv("SMTP_HOST"),
    port,
    secure: process.env.SMTP_SECURE === "true",
    user: requiredEnv("SMTP_USER"),
    password: requiredEnv("SMTP_PASSWORD"),
    recipient: requiredEnv("APPLICATION_RECIPIENT_EMAIL"),
    from: requiredEnv("APPLICATION_FROM_EMAIL"),
  };

  if (
    config.host.endsWith(".example.com") ||
    config.user.includes("your-email") ||
    config.recipient.includes("your-inbox") ||
    config.from.includes("yourdomain.com")
  ) {
    throw new Error("Placeholder SMTP configuration");
  }

  return config;
}

export async function POST(request: NextRequest) {
  let applicationId: string | undefined;

  try {
    const contentLength = Number(request.headers.get("content-length") || 0);
    if (contentLength > 32_000) {
      return NextResponse.json(
        { message: "The submitted application is too large." },
        { status: 413 },
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ message: "Please submit valid form data." }, { status: 400 });
    }

    if (typeof body === "object" && body !== null && "websiteTrap" in body && body.websiteTrap) {
      return NextResponse.json({ success: true });
    }

    const result = applicationSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          message: "Please check the form fields.",
          errors: result.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const data = result.data;
    const ip = getIp(request);

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { message: "Too many requests. Please try again later." },
        { status: 429 },
      );
    }

    const calendlyUrl = configuredCalendlyUrl();

    // Validate all external-service configuration before creating a record.
    const smtp = smtpConfig();
    const transporter = nodemailer.createTransport({
      host: smtp.host,
      port: smtp.port,
      secure: smtp.secure,
      auth: {
        user: smtp.user,
        pass: smtp.password,
      },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    });

    const application = await prisma.application.create({
      data: {
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        profession: data.profession,
        website: data.website || null,
        currentOffer: data.currentOffer,
        targetAudience: data.targetAudience,
        biggestChallenge: data.biggestChallenge,
        desiredResult: data.desiredResult,
        timing: data.timing,
        investmentRange: data.investmentRange,
        consent: data.consent,
      },
    });
    applicationId = application.id;

    const internalText = `
New Mimo lb Strategy Call Application

Application ID: ${application.id}
Submitted: ${application.createdAt.toISOString()}

Full name:
${data.fullName}

Email:
${data.email}

Phone:
${data.phone}

Profession or business:
${data.profession}

Website or social profile:
${data.website || "Not provided"}

Current offer:
${data.currentOffer}

Target audience:
${data.targetAudience}

Biggest challenge:
${data.biggestChallenge}

Desired result:
${data.desiredResult}

Timing:
${data.timing}

Investment range:
${data.investmentRange}

Consent:
${data.consent ? "Yes" : "No"}
`;

    await transporter.sendMail({
      from: smtp.from,
      to: smtp.recipient,
      replyTo: data.email,
      subject: `New Strategy Call Application — ${data.fullName}`,
      text: internalText,
    });

    await transporter.sendMail({
      from: smtp.from,
      to: data.email,
      subject: "We received your Mimo lb application",
      text: `Hi ${data.fullName},

Thank you for applying for a strategy call with Mimo lb.

Your application has been received. If you have not already done so, you can choose a suitable time here:

${calendlyUrl}

Mohammad Zakaria Al Rawwas
Mimo lb

© 2026 Mimo lb. All rights reserved.`,
    });

    return NextResponse.json(
      {
        success: true,
        applicationId: application.id,
        calendlyUrl,
      },
      { status: 201 },
    );
  } catch (error) {
    if (applicationId) {
      try {
        await prisma.application.update({
          where: { id: applicationId },
          data: { status: "DELIVERY_FAILED" },
        });
      } catch (statusError) {
        console.error("Application failure status update failed:", statusError);
      }
    }

    console.error("Application submission failed:", error);

    return NextResponse.json(
      {
        message:
          "The application could not be submitted. Please try again or contact us directly.",
      },
      { status: 500 },
    );
  }
}
