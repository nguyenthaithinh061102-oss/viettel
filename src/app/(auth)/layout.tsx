import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b1220]">
      <header className="border-b border-white/10 px-4 py-4">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-white">
            <span className="flex size-8 items-center justify-center rounded-md bg-[#ee0033] text-sm font-bold">
              V
            </span>
            <span className="font-semibold">Viettel</span>
          </Link>
          <Link
            href="/"
            className="text-sm text-white/70 transition-colors hover:text-white"
          >
            Về trang chủ
          </Link>
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center px-4 py-10">
        {children}
      </main>
    </div>
  );
}
