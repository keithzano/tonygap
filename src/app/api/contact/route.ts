import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, service, message } = body;

    // Validate required fields
    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: "Name, email, and phone are required" },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    // For Vercel deployment, you can use various email services:
    // 1. Resend (recommended for Vercel)
    // 2. SendGrid
    // 3. Nodemailer with SMTP
    // 4. Vercel's native email integration

    // Example using Resend (add RESEND_API_KEY to environment variables):
    const RESEND_API_KEY = process.env.RESEND_API_KEY;

    if (RESEND_API_KEY) {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "TonyGAP Website <noreply@tonygap.co.za>",
          to: ["info@tonygap.co.za"],
          subject: `New Contact Form Submission from ${name}`,
          html: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Service Required:</strong> ${service || "Not specified"}</p>
            <p><strong>Message:</strong></p>
            <p>${message || "No message provided"}</p>
            <hr>
            <p><em>This message was sent from the TonyGAP website contact form.</em></p>
          `,
          reply_to: email,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Resend API error:", errorData);
        return NextResponse.json(
          { error: "Failed to send email. Please try again later." },
          { status: 500 }
        );
      }

      return NextResponse.json(
        { success: true, message: "Thank you! We'll get back to you soon." },
        { status: 200 }
      );
    }

    // Fallback: Log the submission and return success
    // This is useful for development or if email service is not configured
    console.log("Contact form submission:", {
      name,
      email,
      phone,
      service,
      message,
      timestamp: new Date().toISOString(),
    });

    // You can also use a webhook to send to services like Slack, Discord, etc.
    const WEBHOOK_URL = process.env.CONTACT_WEBHOOK_URL;
    if (WEBHOOK_URL) {
      await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: `New TonyGAP Contact:\n*Name:* ${name}\n*Email:* ${email}\n*Phone:* ${phone}\n*Service:* ${service || "N/A"}\n*Message:* ${message || "N/A"}`,
        }),
      });
    }

    return NextResponse.json(
      { 
        success: true, 
        message: "Thank you for your message! We'll get back to you within 24 hours." 
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again later." },
      { status: 500 }
    );
  }
}
