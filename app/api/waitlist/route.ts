import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

type Submission = { name:string; whatsapp:string; role:string; wedding:string; chaos?:string; website?:string };
const allowedRoles = new Set(["Bride or Groom", "Sibling / Family", "Wedding Planner", "Just Exploring"]);

function clean(value:unknown, max:number):string {
  return typeof value === "string" ? value.trim().slice(0,max) : "";
}

export async function POST(request:NextRequest) {
  let body:Submission;
  try { body = await request.json() as Submission; }
  catch { return NextResponse.json({ error:"Please send valid form details." }, { status:400 }); }

  // Quietly accept bot submissions caught by the hidden field.
  if (clean(body.website,100)) return NextResponse.json({ ok:true });

  const name = clean(body.name,100);
  const whatsapp = clean(body.whatsapp,25);
  const role = clean(body.role,40);
  const wedding = clean(body.wedding,150);
  const chaos = clean(body.chaos,500);
  const digits = whatsapp.replace(/\D/g, "");
  if (name.length < 2 || !allowedRoles.has(role) || wedding.length < 3 || digits.length < 8 || digits.length > 15) {
    return NextResponse.json({ error:"Please add your name, a valid WhatsApp number, role, and wedding month and city." }, { status:400 });
  }

  const record = { id:crypto.randomUUID(), submittedAt:new Date().toISOString(), name, whatsapp, role, wedding, chaos };
  const webhook = process.env.WAITLIST_WEBHOOK_URL;
  if (webhook) {
    try {
      const response = await fetch(webhook, {
        method:"POST",
        headers:{ "Content-Type":"application/json", ...(process.env.WAITLIST_WEBHOOK_TOKEN ? { Authorization:`Bearer ${process.env.WAITLIST_WEBHOOK_TOKEN}` } : {}) },
        body:JSON.stringify(record),
        signal:AbortSignal.timeout(8000),
        cache:"no-store",
      });
      if (!response.ok) throw new Error(`Webhook returned ${response.status}`);
    } catch (error) {
      console.error("waitlist_webhook_failed", { id:record.id, error:error instanceof Error ? error.message : String(error) });
      return NextResponse.json({ error:"We couldn't save your details just now. Please try again shortly." }, { status:503 });
    }
  } else {
    // Vercel function logs are the safe zero-config fallback; configure a webhook for durable storage.
    console.info("waitlist_submission", record);
  }
  return NextResponse.json({ ok:true, id:record.id });
}
