import { NextRequest, NextResponse } from "next/server";

type ContactBody = {
  nome?: string;
  clinica?: string;
  email?: string;
  tel?: string;
  plano?: string;
  addon?: boolean;
  msg?: string;
};

function field(value: string | undefined, fallback = "—") {
  const trimmed = value?.trim();
  return trimmed ? trimmed.slice(0, 1024) : fallback;
}

export async function POST(request: NextRequest) {
  const webhook = process.env.DISCORD_WEBHOOK;
  if (!webhook) {
    return NextResponse.json(
      { error: "DISCORD_WEBHOOK not configured" },
      { status: 500 }
    );
  }

  let body: ContactBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const payload = {
    embeds: [
      {
        title: "🆕 Novo contacto — Vistoo",
        color: 0x3b6fd4,
        fields: [
          { name: "👤 Nome", value: field(body.nome), inline: true },
          { name: "🏥 Clínica", value: field(body.clinica), inline: true },
          { name: "📧 Email", value: field(body.email), inline: true },
          { name: "📞 Telefone", value: field(body.tel), inline: true },
          { name: "📦 Plano", value: field(body.plano), inline: true },
          {
            name: "🚀 Add-on SEO com IA",
            value: body.addon ? "Sim (+€89/mês)" : "Não",
            inline: true,
          },
          { name: "💬 Mensagem", value: field(body.msg), inline: false },
        ],
        footer: { text: "vistoo.pt" },
        timestamp: new Date().toISOString(),
      },
    ],
  };

  const res = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok && res.status !== 204) {
    const detail = await res.text().catch(() => "");
    console.error("Discord webhook failed", res.status, detail);
    return NextResponse.json({ error: "Webhook failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
