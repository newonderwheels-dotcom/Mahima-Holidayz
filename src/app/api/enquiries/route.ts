import { NextResponse } from "next/server";
import { z } from "zod";
import { createEnquiry } from "@/lib/store";

const EnquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(120),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone / WhatsApp number.")
    .max(20),
  email: z.string().trim().email("Please enter a valid email address.").or(z.literal("")),
  packageName: z.string().trim().max(160).default(""),
  travelDate: z.string().trim().max(60).default(""),
  travelers: z.string().trim().max(40).default(""),
  message: z.string().trim().min(5, "Please share a brief message about your trip.").max(2000),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = EnquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Please check your enquiry details.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const enquiry = await createEnquiry(parsed.data);
    return NextResponse.json({ ok: true, enquiry }, { status: 201 });
  } catch (err) {
    console.error("POST /api/enquiries error:", err);
    return NextResponse.json(
      { error: "Unable to submit your enquiry right now. Please try WhatsApp." },
      { status: 500 }
    );
  }
}
