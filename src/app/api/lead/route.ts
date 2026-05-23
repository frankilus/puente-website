import { NextRequest, NextResponse } from "next/server";

interface LeadPayload {
  name?: string;
  email?: string;
  phone?: string;
  interest?: string;
  usQuote?: string;
  message?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: LeadPayload = await request.json();

    // Validate required fields server-side
    if (!body.name || !body.email) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: "Invalid email address." },
        { status: 400 }
      );
    }

    // Log submission (wire to email/CRM here — see README for instructions)
    console.log("[Puente Lead]", {
      timestamp: new Date().toISOString(),
      name: body.name,
      email: body.email,
      phone: body.phone || "(not provided)",
      interest: body.interest || "(not specified)",
      usQuote: body.usQuote ? `$${body.usQuote}` : "(not provided)",
      message: body.message || "(none)",
    });

    // TODO: Wire to your email/CRM provider. Examples:
    //   - Resend:    POST https://api.resend.com/emails with API key
    //   - Mailchimp: POST to /3.0/lists/{list_id}/members
    //   - HubSpot:   POST to /crm/v3/objects/contacts
    //   - Airtable:  POST to /v0/{base_id}/{table_name}/records
    //   See README.md for wiring instructions.

    return NextResponse.json({ success: true }, { status: 200 });
  } catch {
    console.error("[Puente Lead] Error processing request");
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
