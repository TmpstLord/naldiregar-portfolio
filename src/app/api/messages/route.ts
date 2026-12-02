import { NextResponse } from "next/server";
import { contactMessageSchema } from "@/lib/validations";

// Discord menolak teks yang melewati batasnya, jadi dipotong dulu
const cut = (text: string, max: number) =>
  text.length > max ? `${text.slice(0, max - 1)}…` : text;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactMessageSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Validasi input gagal",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const { name, email, subject, message } = parsed.data;
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

    if (!webhookUrl) {
      // Di produksi, jangan pura-pura sukses: pesan tidak akan sampai ke siapa pun
      if (process.env.NODE_ENV === "production") {
        console.error("DISCORD_WEBHOOK_URL belum diatur, pesan tidak terkirim");
        return NextResponse.json(
          {
            success: false,
            message:
              "Layanan pesan sedang bermasalah. Silakan hubungi lewat email.",
          },
          { status: 503 },
        );
      }
      // Saat pengembangan lokal, cukup tampilkan di terminal
      console.log("[PORTFOLIO MESSAGE]", { name, email, subject, message });
    } else {
      const discordResponse = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify({
          username: "Tempest Portfolio",
          // Cegah isian pengirim memicu @everyone atau @here
          allowed_mentions: { parse: [] },
          embeds: [
            {
              title: cut(`📩 Pesan Baru: ${subject}`, 250),
              description: cut(message, 4000),
              color: 0xf2d230, // kuning bolt, sama dengan aksen situs
              fields: [
                { name: "Pengirim", value: cut(name, 1000), inline: true },
                { name: "Email", value: cut(email, 1000), inline: true },
              ],
              timestamp: new Date().toISOString(),
            },
          ],
        }),
      });

      if (!discordResponse.ok) {
        console.error("Discord webhook gagal, status:", discordResponse.status);
        throw new Error("Gagal mengirim notifikasi ke Discord");
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: "Pesan berhasil dikirim! Terima kasih telah menghubungi.",
      },
      { status: 201 },
    );
  } catch (err) {
    console.error("Gagal memproses pesan:", err);
    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat memproses permintaan.",
      },
      { status: 500 },
    );
  }
}
