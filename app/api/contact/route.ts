import { NextResponse } from "next/server";
import { Resend } from "resend";
import { profile } from "@/data/profile";
import { contactSchema } from "@/lib/contactSchema";

const resendApiKey = process.env.RESEND_API_KEY;
const contactToEmail = process.env.CONTACT_TO_EMAIL ?? profile.contact.email;
const contactFromEmail =
  process.env.CONTACT_FROM_EMAIL ?? "Portfolio Contact <onboarding@resend.dev>";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const result = contactSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      {
        errors: result.error.flatten().fieldErrors,
        message: "Please fix the highlighted fields.",
      },
      { status: 400 }
    );
  }

  if (!resendApiKey) {
    return NextResponse.json(
      {
        message:
          "Contact route is configured, but RESEND_API_KEY is missing from the environment.",
      },
      { status: 503 }
    );
  }

  const resend = new Resend(resendApiKey);
  const { email, message, name } = result.data;

  const response = await resend.emails.send({
    from: contactFromEmail,
    replyTo: email,
    subject: `Portfolio inquiry from ${name}`,
    text: [`Name: ${name}`, `Email: ${email}`, "", "Message:", message].join(
      "\n"
    ),
    to: contactToEmail,
  });

  if (response.error) {
    return NextResponse.json(
      {
        message: response.error.message,
      },
      { status: 500 }
    );
  }

  return NextResponse.json({
    message: "Message sent successfully.",
  });
}
