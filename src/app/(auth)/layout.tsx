import Image from "next/image";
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
          <Link href="/" className="flex items-center">
            <Image
              src="/brand/viettel-wordmark.webp"
              alt="Viettel"
              width={150}
              height={32}
              className="h-8 w-auto"
              priority
            />
          </Link>
          <Link
            href="/"
            className="text-sm text-white/70 transition-colors hover:text-white max-md:inline-flex max-md:min-h-11 max-md:items-center max-md:active:text-white"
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
