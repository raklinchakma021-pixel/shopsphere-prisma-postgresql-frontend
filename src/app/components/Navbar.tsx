// components/Navbar.tsx
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/[.08] bg-white/80 backdrop-blur-md dark:border-white/[.145] dark:bg-black/80">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            className="dark:invert h-5 w-[100px]"
            src="/next.svg"
            alt="Next.js logo"
            width={100}
            height={20}
            priority
          />
        </Link>

        {/* Navigation Links */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-400 md:flex">
          <Link href="/products" className="transition-colors hover:text-black dark:hover:text-white">
            Products
          </Link>
          <Link href="/categories" className="transition-colors hover:text-black dark:hover:text-white">
            Categories
          </Link>
          <Link href="/orders" className="transition-colors hover:text-black dark:hover:text-white">
            Orders
          </Link>
          <Link href="/reviews" className="transition-colors hover:text-black dark:hover:text-white">
            Reviews
          </Link>
        </nav>

        {/* Auth Actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="flex h-9 items-center justify-center rounded-full px-4 text-sm font-medium text-black transition-colors hover:bg-black/[.04] dark:text-white dark:hover:bg-[#1a1a1a]"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="flex h-9 items-center justify-center rounded-full bg-black px-4 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
          >
            Register
          </Link>
        </div>
      </div>
    </header>
  );
}