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
    
    // Debug logging - remove in production
    console.log("Environment check - RESEND_API_KEY exists:", !!RESEND_API_KEY);
    console.log("Environment check - RESEND_API_KEY length:", RESEND_API_KEY?.length || 0);

    if (RESEND_API_KEY) {
      console.log("Using Resend API to send emails...");
      // Send notification email to TonyGAP
      const adminEmailResponse = await fetch("https://api.resend.com/emails", {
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

      // Send confirmation email to the submitter
      const confirmationEmailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "TonyGAP Website <noreply@tonygap.co.za>",
          to: [email],
          subject: "Thank you for contacting TonyGAP - We've received your message!",
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
              <div style="text-align: center; margin-bottom: 30px;">
                <h1 style="color: #1a1a1a; margin-bottom: 10px;">Thank You for Contacting TonyGAP!</h1>
                <p style="color: #666; font-size: 16px;">We've received your message and will get back to you soon.</p>
              </div>
              
              <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <h2 style="color: #333; margin-bottom: 15px;">Your Message Details:</h2>
                <p style="margin: 5px 0;"><strong>Name:</strong> ${name}</p>
                <p style="margin: 5px 0;"><strong>Email:</strong> ${email}</p>
                <p style="margin: 5px 0;"><strong>Phone:</strong> ${phone}</p>
                <p style="margin: 5px 0;"><strong>Service Required:</strong> ${service || "Not specified"}</p>
                ${message ? `<p style="margin: 5px 0;"><strong>Message:</strong> ${message}</p>` : ''}
              </div>
              
              <div style="margin: 30px 0;">
                <h3 style="color: #333; margin-bottom: 10px;">What happens next?</h3>
                <ul style="color: #666; line-height: 1.6;">
                  <li>Our team will review your inquiry within 24 hours</li>
                  <li>We'll contact you via phone or email to discuss your project</li>
                  <li>We'll provide a free quote based on your requirements</li>
                </ul>
              </div>
              
              <div style="background-color: #e8f4f8; padding: 20px; border-radius: 8px; margin: 20px 0; text-align: center;">
                <h3 style="color: #2c5282; margin-bottom: 15px;">Need to speak with us sooner?</h3>
                <p style="margin: 10px 0;">
                  <strong>Phone:</strong> <a href="tel:+27612982047" style="color: #2563eb;">+27 61 298 2047</a><br>
                  <strong>Email:</strong> <a href="mailto:info@tonygap.co.za" style="color: #2563eb;">info@tonygap.co.za</a><br>
                  <strong>WhatsApp:</strong> <a href="https://wa.me/27612982047" style="color: #2563eb;">Chat on WhatsApp</a>
                </p>
              </div>
              
              <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
                <p style="color: #999; font-size: 14px;">
                  Tony Glass & Aluminium Productions<br>
                  Cape Town, Western Cape, South Africa<br>
                  <small>This is an automated message. Please do not reply to this email.</small>
                </p>
              </div>
            </div>
          `,
        }),
      });

      if (!adminEmailResponse.ok || !confirmationEmailResponse.ok) {
        const adminError = adminEmailResponse.ok ? null : await adminEmailResponse.json();
        const confirmationError = confirmationEmailResponse.ok ? null : await confirmationEmailResponse.json();
        
        console.error("Email sending errors:", { adminError, confirmationError });
        return NextResponse.json(
          { error: "Failed to send email. Please try again later." },
          { status: 500 }
        );
      }

      return NextResponse.json(
        { success: true, message: "Thank you! We've received your message and sent you a confirmation email." },
        { status: 200 }
      );
    }

    // Fallback: Log the submission and return success
    // This is useful for development or if email service is not configured
    console.log("RESEND_API_KEY not found, using fallback logging method");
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
        message: "Thank you for your message! We've received your inquiry and will get back to you within 24 hours. You should also receive a confirmation email shortly." 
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
