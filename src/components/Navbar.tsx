import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-platform-dark/85 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center">
          <span className="font-logo text-xl font-bold tracking-tight text-white leading-none">
            programamos
          </span>
        </Link>
        <a
          href="mailto:hola@programamos.st"
          className="inline-flex h-9 items-center justify-center rounded-lg bg-ov-pink px-4 text-[13px] font-medium text-white shadow-sm transition-colors hover:bg-ov-pink-hover"
        >
          Escribinos
        </a>
      </div>
    </nav>
  );
}
