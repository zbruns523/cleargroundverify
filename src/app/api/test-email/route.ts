import { NextResponse } from "next/server";
import { sendMail } from "@/lib/mailer";

export async function GET() {
  try {
    await sendMail({
      to: "admin@cleargroundverify.com",
      subject: "Test email from Clear Ground Verify",
      text: "✅ This is a test email using Mailtrap Email API.",
    });
    return NextResponse.json({ success: true });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}