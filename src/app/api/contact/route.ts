import { NextResponse } from "next/server";
import { Resend } from "resend";
import type { ContactFormPayload } from "@/types";
import { companyConfig } from "@/config/company";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ContactFormPayload>;

    const fullName = body.fullName?.trim() || "";
    const email = body.email?.trim() || "";
    const phone = body.phone?.trim() || "";
    const subject = body.subject?.trim() || "";
    const message = body.message?.trim() || "";

    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }

    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!phone || phone.length < 7) {
      return NextResponse.json(
        { error: "Please enter a valid telephone number." },
        { status: 400 }
      );
    }

    if (!subject) {
      return NextResponse.json(
        { error: "Please select or enter an inquiry subject." },
        { status: 400 }
      );
    }

    if (!message || message.length < 10) {
      return NextResponse.json(
        { error: "Please enter a message of at least 10 characters." },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;

    // Graceful fallback when Resend is not yet configured
    if (!resendApiKey) {
      return NextResponse.json(
        {
          fallback: true,
          message:
            "Direct email delivery is not configured yet. Use the pre-filled email or WhatsApp button below to send your inquiry immediately.",
        },
        { status: 200 }
      );
    }

    const resend = new Resend(resendApiKey);
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "CWSL Website <onboarding@resend.dev>";
    const toEmail =
      process.env.CONTACT_TO_EMAIL || companyConfig.contact.email;

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[CWSL Website] ${subject} — ${fullName}`,
      text: [
        `New inquiry from the CWSL Corporate Website`,
        ``,
        `Full Name: ${fullName}`,
        `Email: ${email}`,
        `Telephone: ${phone}`,
        `Subject: ${subject}`,
        ``,
        `Message:`,
        message,
      ].join("\n"),
    });

    if (error) {
      return NextResponse.json(
        {
          fallback: true,
          error:
            "We could not deliver your message automatically. Please use the direct email or WhatsApp link below.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you for contacting CWSL. Your inquiry has been sent and our team will respond promptly.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request. Please check your entries and try again." },
      { status: 400 }
    );
  }
}