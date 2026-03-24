import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-platform-dark">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="inline-flex w-fit">
            <span className="font-logo text-lg font-bold tracking-tight text-white leading-none">
              programamos
            </span>
          </Link>
          <p className="text-[13px] text-slate-400">
            © {new Date().getFullYear()} programamos ·{" "}
            <a
              href="mailto:hola@programamos.st"
              className="text-slate-300 transition-colors hover:text-ov-pink"
            >
              hola@programamos.st
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
