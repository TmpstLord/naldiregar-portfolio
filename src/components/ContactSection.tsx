"use client";

import { useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import type { ContactMessageInput } from "@/lib/validations";

// Pastikan sama dengan email di halaman resume dan di formulir lamaran
const CONTACT_EMAIL = "naldiregar.17@gmail.com";
const GITHUB_URL = "https://github.com/TmpstLord";
// Isi dengan URL profil LinkedIn-mu. Kalau dikosongkan, tautannya tidak ditampilkan.
const LINKEDIN_URL = "";

type FieldErrors = Partial<Record<keyof ContactMessageInput, string[]>>;
type CopyState = "idle" | "copied" | "failed";

const inputClass =
  "w-full border-0 border-b border-[var(--line)] bg-transparent px-0 py-3 text-lg text-[var(--bone)] placeholder:text-[var(--rain)]/75 transition-colors focus:border-[var(--bolt)] focus:outline-none";
const labelClass =
  "block font-mono text-xs uppercase tracking-wider text-[var(--rain)]";
const errorClass = "mt-2 text-sm text-[#ff9d8a]";

export default function ContactSection() {
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const [formData, setFormData] = useState<ContactMessageInput>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopyState("copied");
    } catch (err) {
      console.error("Gagal menyalin email:", err);
      setCopyState("failed");
    }
    setTimeout(() => setCopyState("idle"), 2500);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFieldErrors({});
    setSubmitStatus(null);

    try {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();

      if (!response.ok) {
        if (data.errors) setFieldErrors(data.errors);
        setSubmitStatus({
          type: "error",
          text: data.message || "Periksa kembali isian formulir.",
        });
        return;
      }

      setSubmitStatus({
        type: "success",
        text: data.message || "Pesan berhasil dikirim!",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setSubmitStatus({
        type: "error",
        text: "Gagal terhubung ke server. Silakan coba lagi atau hubungi lewat email.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyLabel =
    copyState === "copied"
      ? "Email tersalin"
      : copyState === "failed"
        ? `Salin manual: ${CONTACT_EMAIL}`
        : `Salin ${CONTACT_EMAIL}`;

  return (
    <section
      id="contact"
      className="border-t border-[var(--line)] bg-[var(--deck)] py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-[2fr_3fr]">
        {/* Kiri: ajakan dan kontak langsung */}
        <div>
          <p className="font-mono text-sm text-[var(--rain)]">
            <span aria-hidden className="text-[var(--bolt)]">
              $
            </span>{" "}
            contact --open
          </p>
          <h2 className="display mt-4 text-5xl leading-none sm:text-6xl">
            Tertarik berkolaborasi atau rekrutmen?
          </h2>
          <p className="mt-6 max-w-md text-lg leading-8 text-[var(--bone)]/85">
            Saya terbuka untuk magang maupun posisi penuh waktu sebagai Backend
            Engineer, Full-Stack Web Developer, atau Game Systems Developer.
            Kirim pesan lewat formulir, atau hubungi langsung lewat email.
          </p>

          <p className="mt-6 flex items-center gap-3 font-mono text-sm text-[var(--rain)]">
            <span
              aria-hidden
              className="h-2 w-2 shrink-0 rotate-45 bg-[var(--bolt)]"
            />
            Manado, Sulawesi Utara · terbuka untuk remote atau relokasi
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 text-lg">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="mark cursor-pointer text-left"
            >
              {copyLabel}
            </button>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mark">
              Buka aplikasi email
            </a>
          </div>

          <p className="mt-10 text-[var(--rain)]">
            Atau lihat profil saya di{" "}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mark"
            >
              GitHub @TmpstLord
            </a>
            {LINKEDIN_URL && (
              <>
                {" "}
                dan{" "}
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mark"
                >
                  LinkedIn
                </a>
              </>
            )}
          </p>
        </div>

        {/* Kanan: formulir */}
        <form onSubmit={handleSubmit} noValidate className="space-y-8">
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className={labelClass}>
                Nama
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                placeholder="Nama Anda / Perusahaan"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                aria-invalid={Boolean(fieldErrors.name?.[0])}
                aria-describedby={
                  fieldErrors.name?.[0] ? "name-error" : undefined
                }
                className={inputClass}
              />
              {fieldErrors.name?.[0] && (
                <p id="name-error" className={errorClass}>
                  {fieldErrors.name[0]}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="email" className={labelClass}>
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="nama@perusahaan.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                aria-invalid={Boolean(fieldErrors.email?.[0])}
                aria-describedby={
                  fieldErrors.email?.[0] ? "email-error" : undefined
                }
                className={inputClass}
              />
              {fieldErrors.email?.[0] && (
                <p id="email-error" className={errorClass}>
                  {fieldErrors.email[0]}
                </p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="subject" className={labelClass}>
              Subjek
            </label>
            <input
              id="subject"
              type="text"
              placeholder="Contoh: Tawaran interview Backend Developer"
              value={formData.subject}
              onChange={(e) =>
                setFormData({ ...formData, subject: e.target.value })
              }
              aria-invalid={Boolean(fieldErrors.subject?.[0])}
              aria-describedby={
                fieldErrors.subject?.[0] ? "subject-error" : undefined
              }
              className={inputClass}
            />
            {fieldErrors.subject?.[0] && (
              <p id="subject-error" className={errorClass}>
                {fieldErrors.subject[0]}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="message" className={labelClass}>
              Pesan
            </label>
            <textarea
              id="message"
              rows={4}
              placeholder="Tuliskan detail proyek, posisi yang ditawarkan, atau pertanyaan"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              aria-invalid={Boolean(fieldErrors.message?.[0])}
              aria-describedby={
                fieldErrors.message?.[0] ? "message-error" : undefined
              }
              className={`${inputClass} resize-none`}
            />
            {fieldErrors.message?.[0] && (
              <p id="message-error" className={errorClass}>
                {fieldErrors.message[0]}
              </p>
            )}
          </div>

          {submitStatus && (
            <p
              role={submitStatus.type === "error" ? "alert" : "status"}
              className={`border-l-2 py-1 pl-4 ${
                submitStatus.type === "success"
                  ? "border-[#8fd3a8] text-[#8fd3a8]"
                  : "border-[#ff9d8a] text-[#ff9d8a]"
              }`}
            >
              {submitStatus.text}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="ui inline-flex cursor-pointer items-center gap-2 bg-[var(--bolt)] px-6 py-3 text-lg font-semibold text-[var(--squall)] transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Mengirim...
              </>
            ) : (
              "Kirim pesan"
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
