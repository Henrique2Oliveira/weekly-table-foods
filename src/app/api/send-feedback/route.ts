import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { feedback, sentiment } = body;

    if (!feedback) {
      return NextResponse.json({ message: "Feedback is required" }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: "Gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: "New Feedback Received",
      text: `Feedback: ${feedback}\nSentiment: ${sentiment || "Not specified"}`,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ message: "Feedback sent successfully!" }, { status: 200 });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json({ message: "Error sending feedback", error }, { status: 500 });
  }
}
