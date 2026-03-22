import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import Image from "next/image";

export default function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 z-40 glass border-b px-6 py-4 flex items-center justify-between">
            <Link href="/" className="font-black text-2xl tracking-tighter uppercase flex items-center gap-3 hover:opacity-80 transition-opacity">
                <Image src="/icon.png" alt="Nike Gravity Logo" width={24} height={24} className="dark:invert hidden md:block" unoptimized />
                Nike Gravity
            </Link>
            <nav className="hidden md:flex items-center gap-8 font-medium text-sm">
                <Link href="/shop" className="hover:opacity-60 transition-opacity uppercase tracking-wider text-xs">Collection</Link>
                <Link href="/technology" className="hover:opacity-60 transition-opacity uppercase tracking-wider text-xs">Technology</Link>
                <Link href="/reviews" className="hover:opacity-60 transition-opacity uppercase tracking-wider text-xs">Reviews</Link>
                <Link href="/about" className="hover:opacity-60 transition-opacity uppercase tracking-wider text-xs">About</Link>
                <Link href="/contact" className="hover:opacity-60 transition-opacity uppercase tracking-wider text-xs">Contact</Link>
            </nav>
            <div className="flex items-center gap-4">
                <ThemeToggle />
            </div>
        </header>
    );
}
