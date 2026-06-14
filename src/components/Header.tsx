import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import Image from "next/image";

export default function Header() {
    return (
        <header className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] glass px-8 py-3 rounded-full flex items-center justify-between w-max min-w-[320px] md:min-w-[600px] gap-12 border shadow-[0_8px_32px_0_rgba(var(--accent-rgb),0.2)]">
            <Link href="/" className="font-black text-2xl tracking-tighter uppercase flex items-center gap-2 hover:scale-105 transition-transform group">
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center group-hover:rotate-12 transition-transform shadow-[0_0_15px_rgba(var(--accent-rgb),0.3)]">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-background">
                    <path d="M21 8.2c-4.4 0-9.4 3.3-9.4 3.3l-5.6-3.3s5 3.3 5 5c0 1.7-5 5-5 5l5.6-3.3s5 3.3 9.4 3.3c0 0-4.4-3.3-4.4-5 0-1.7 4.4-5 4.4-5z" />
                  </svg>
                </div>
                <span className="hidden md:inline text-foreground">Gravity</span>
            </Link>
            <nav className="hidden md:flex items-center gap-10 font-bold text-sm">
                <Link href="/shop" className="hover:text-accent transition-colors uppercase tracking-widest text-[10px]">Collection</Link>
                <Link href="/technology" className="hover:text-accent transition-colors uppercase tracking-widest text-[10px]">Physics</Link>
                <Link href="/reviews" className="hover:text-accent transition-colors uppercase tracking-widest text-[10px]">Feedback</Link>
                <Link href="/about" className="hover:text-accent transition-colors uppercase tracking-widest text-[10px]">Origins</Link>
            </nav>
            <div className="flex items-center gap-6">
                <ThemeToggle />
                <Link href="/shop" className="bg-accent text-accent-foreground px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest hover:scale-110 active:scale-95 transition-transform shadow-[0_0_20px_rgba(var(--accent-rgb),0.3)]">
                  Shop
                </Link>
            </div>
        </header>
    );
}
