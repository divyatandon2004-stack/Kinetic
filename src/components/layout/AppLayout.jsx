"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AppLayout({ children }) {
    const pathname = usePathname();

    // 1. If we are on the Landing Page, just show the content without the Sidebar
    if (pathname === "/") {
        return <>{children}</>;
    }

    // 2. Otherwise, show the full Titan Sidebar for internal pages
    const isActive = (path) => pathname.startsWith(path)
        ? "text-primary bg-[#1d2020] border-l-4 border-primary"
        : "text-white/40 hover:bg-white/5 hover:text-white";

    return (
        <div className="flex min-h-screen bg-background">
            {/* Persistent Sidebar */}
            <aside className="hidden md:flex flex-col h-screen fixed left-0 top-0 z-40 w-72 bg-[#121414] border-r border-white/5 pt-20">
                <div className="px-8 mb-10">
                    <h2 className="text-xl font-black font-headline italic text-white">KINETIC <span className="text-primary">PRO</span></h2>
                    <p className="text-[10px] font-label uppercase tracking-[0.3em] text-white/30 mt-1">Athlete Command</p>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    <Link href="/dashboard" className={`flex items-center gap-4 px-6 py-4 font-headline font-bold uppercase italic transition-all ${isActive('/dashboard')}`}>
                        <span className="material-symbols-outlined">analytics</span> Stats
                    </Link>
                    <Link href="/library/football" className={`flex items-center gap-4 px-6 py-4 font-headline font-bold uppercase italic transition-all ${isActive('/library')}`}>
                        <span className="material-symbols-outlined">fitness_center</span> Library
                    </Link>
                    <Link href="/fuel" className={`flex items-center gap-4 px-6 py-4 font-headline font-bold uppercase italic transition-all ${isActive('/fuel')}`}>
                        <span className="material-symbols-outlined">restaurant</span> Fuel
                    </Link>
                    <Link href="/community" className={`flex items-center gap-4 px-6 py-4 font-headline font-bold uppercase italic transition-all ${isActive('/community')}`}>
                        <span className="material-symbols-outlined">groups</span> Arena
                    </Link>
                </nav>

                <div className="p-8 border-t border-white/5">
                    <Link href="/" className="text-[10px] font-label uppercase text-white/20 hover:text-primary transition-colors">Sign Out — Terminal 0.1</Link>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 md:ml-72 transition-all">
                {children}
            </main>
        </div>
    );
}