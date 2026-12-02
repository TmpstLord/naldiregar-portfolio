import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center px-6 pb-20 pt-32">
      <div className="mx-auto w-full max-w-6xl">
        {/* Keluaran terminal: nyambung dengan gaya $ whoami dan tree di beranda */}
        <div className="font-mono text-sm leading-7">
          <p className="text-[var(--rain)]">
            <span aria-hidden className="select-none text-[var(--bolt)]">
              $
            </span>{" "}
            <span className="text-[var(--bone)]">cd halaman-yang-dituju</span>
          </p>
          <p className="text-[var(--bolt)]">
            bash: cd: halaman-yang-dituju: No such file or directory
          </p>
          <p aria-hidden className="text-[var(--rain)]">
            <span className="select-none text-[var(--bolt)]">$</span>
            <span className="caret ml-2 inline-block h-4 w-2 translate-y-0.5 bg-[var(--bolt)]" />
          </p>
        </div>

        <p
          aria-hidden
          className="display mt-10 text-[clamp(5rem,18vw,13rem)] leading-[0.85] text-[var(--bone)]"
        >
          404
        </p>

        <h1 className="display mt-6 text-2xl text-[var(--rain)] sm:text-3xl">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-4 max-w-xl text-xl leading-8 text-[var(--bone)]/85">
          Alamat yang kamu tuju tidak tersedia atau sudah dipindahkan.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-lg">
          <Link
            href="/"
            className="bg-[var(--bolt)] px-5 py-2.5 text-base font-semibold text-[var(--squall)] transition-transform hover:-translate-y-0.5"
          >
            Kembali ke beranda
          </Link>
          <Link href="/#projects" className="mark">
            Lihat studi kasus
          </Link>
        </div>
      </div>
    </main>
  );
}
