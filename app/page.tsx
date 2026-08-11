import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans dark:bg-black">
     

      {/* Main Hero Content */}
      <main className="flex flex-1 items-center justify-center px-6 py-24">
        <div className="flex max-w-xl flex-col items-center gap-6 text-center">
          <h1 className="text-4xl font-semibold tracking-tight text-black dark:text-zinc-50 sm:text-5xl">
            Welcome back!
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Select an option above to access your account, register a new profile, or browse our latest products.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="/products"
              className="flex h-12 items-center justify-center rounded-full bg-black px-6 text-base font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}