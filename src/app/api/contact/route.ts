import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const data = await req.formData();
    const name = data.get("name") as string;
    const email = data.get("email") as string;
    const company = data.get("company") as string | null;
    const service = data.get("service") as string | null;
    const message = data.get("message") as string;

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Campos requeridos faltantes" }, { status: 400 });
    }

    await prisma.contactMessage.create({
      data: { name, email, company, service, message },
    });

    return NextResponse.redirect(new URL("/?sent=1", req.url));
  } catch {
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}
