import Link from 'next/link';

export default function DashboardPage() {
    return (
        <div className="pt-24 pb-24 md:pb-8 px-6 min-h-screen bg-background relative overflow-hidden">

            {/* --- ELITE LAYER: HUD GRID & GHOST TEXT --- */}
            <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

            <div className="absolute -right-10 -bottom-20 hidden lg:block overflow-hidden pointer-events-none select-none z-0">
                <span className="font-headline font-black text-[20rem] text-white/[0.02] uppercase italic">DATA</span>
            </div>
            {/* ------------------------------------------ */}

            <div className="max-w-7xl mx-auto space-y-8 relative z-10">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-6 gap-4">
                    <div className="space-y-1">
                        <h1 className="text-5xl md:text-6xl font-black font-headline uppercase tracking-tighter text-white italic">
                            Performance <span className="text-primary">Intelligence</span>
                        </h1>
                        <p className="text-white/30 font-label text-[10px] uppercase tracking-[0.4em]">Biometric_Stream // Terminal_v0.1</p>
                    </div>
                    <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/5">
                        <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                        <span className="font-label text-[10px] text-primary uppercase tracking-[0.3em] font-bold">Sync: Live</span>
                    </div>
                </div>

                {/* Hero Stats Bento Grid */}
                <section className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">

                    {/* Speed Metric */}
                    <div className="bg-surface-container-high metric-clip p-8 relative overflow-hidden flex flex-col justify-between group border border-white/5 hover:border-primary/30 transition-all cursor-crosshair">
                        <span className="font-label text-[10px] uppercase text-white/20 absolute top-6 right-8">Metric_01</span>
                        <div className="space-y-1">
                            <span className="text-primary font-label text-xs uppercase tracking-[0.2em] font-bold">Top Speed</span>
                            <h3 className="text-6xl font-black font-headline tracking-tighter text-white flex items-baseline gap-2 group-hover:translate-x-1 transition-transform">
                                32.4 <span className="text-xl font-medium text-white/20 italic">KM/H</span>
                            </h3>
                        </div>
                        <div className="mt-8 flex items-center gap-2 text-primary/70">
                            <span className="material-symbols-outlined text-sm">speed</span>
                            <span className="font-label text-[10px] uppercase font-bold text-white/40 group-hover:text-primary transition-colors">+4% vs last week</span>
                        </div>
                    </div>

                    {/* Power Metric */}
                    <div className="bg-surface-container-high metric-clip p-8 relative overflow-hidden flex flex-col justify-between group border border-white/5 hover:border-primary/30 transition-all cursor-crosshair">
                        <span className="font-label text-[10px] uppercase text-white/20 absolute top-6 right-8">Metric_02</span>
                        <div className="space-y-1">
                            <span className="text-primary font-label text-xs uppercase tracking-[0.2em] font-bold">Peak Power</span>
                            <h3 className="text-6xl font-black font-headline tracking-tighter text-white flex items-baseline gap-2 group-hover:translate-x-1 transition-transform">
                                842 <span className="text-xl font-medium text-white/20 italic">WATTS</span>
                            </h3>
                        </div>
                        <div className="mt-8 flex items-center gap-2 text-primary/70">
                            <span className="material-symbols-outlined text-sm">bolt</span>
                            <span className="font-label text-[10px] uppercase font-bold text-white/40 group-hover:text-primary transition-colors">PR reached Tuesday</span>
                        </div>
                    </div>

                    {/* Recovery Metric */}
                    <Link href="/fuel" className="bg-surface-container-high metric-clip p-8 relative overflow-hidden flex flex-col justify-between group border border-white/5 hover:bg-[#1d2020] hover:border-primary/30 transition-all">
                        <span className="font-label text-[10px] uppercase text-white/20 absolute top-6 right-8">Metric_03</span>
                        <div className="space-y-1">
                            <span className="text-primary font-label text-xs uppercase tracking-[0.2em] font-bold">Recovery</span>
                            <h3 className="text-6xl font-black font-headline tracking-tighter text-white group-hover:translate-x-1 transition-transform">92<span className="text-xl font-medium text-white/20 italic">%</span></h3>
                        </div>
                        <div className="mt-8 flex items-center gap-2 text-white/40">
                            <span className="material-symbols-outlined text-sm">check_circle</span>
                            <span className="font-label text-[10px] uppercase font-bold text-primary tracking-widest">Optimal for PR</span>
                        </div>
                    </Link>

                    {/* Volume Card */}
                    <div className="bg-primary p-8 metric-clip flex flex-col justify-between text-background group transition-all hover:brightness-110">
                        <div className="space-y-1">
                            <span className="font-label text-[10px] uppercase tracking-[0.2em] font-black opacity-40">Monthly Volume</span>
                            <h3 className="text-4xl font-black font-headline tracking-tighter italic uppercase">142.5 HR</h3>
                        </div>
                        <div className="mt-6 flex items-end gap-1.5 h-16">
                            {[40, 60, 80, 95].map((h, i) => (
                                <div key={i} className="bg-black/20 w-full group-hover:bg-black/40 transition-all" style={{ height: `${h}%` }}></div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Lower Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <section className="lg:col-span-2 bg-[#121414] p-10 border border-white/5 relative overflow-hidden">
                        <h2 className="text-xl font-black font-headline uppercase tracking-tighter text-white/20 mb-8 italic">Performance_Variance</h2>
                        {/* SVG with Neon Glow */}
                        <div className="relative h-48 w-full">
                            <svg className="w-full h-full" viewBox="0 0 400 100" preserveAspectRatio="none">
                                <path
                                    d="M0,80 L50,60 L100,65 L150,40 L200,45 L250,10 L300,25 L350,5 L400,10"
                                    fill="none"
                                    stroke="#f3ffca"
                                    strokeWidth="3"
                                    className="drop-shadow-[0_0_10px_rgba(243,255,202,0.5)] opacity-80"
                                />
                            </svg>
                        </div>
                    </section>

                    <section className="space-y-6">
                        <h2 className="text-xl font-black font-headline uppercase text-white/20 italic">Recent_Logs</h2>
                        <div className="space-y-3">
                            <div className="bg-surface-container-high border-l-4 border-primary p-6 hover:bg-white/5 transition-all cursor-pointer group">
                                <p className="text-[10px] font-label text-primary uppercase font-black tracking-widest mb-1">Today • 06:30</p>
                                <h4 className="font-headline font-black text-xl uppercase italic group-hover:text-white transition-colors">HIIT Sprint Protocol</h4>
                            </div>
                            <div className="bg-surface-container-high border-l-4 border-white/5 p-6 opacity-40 hover:opacity-100 transition-all cursor-pointer group">
                                <p className="text-[10px] font-label text-white/30 uppercase font-black tracking-widest mb-1">Yesterday • 18:00</p>
                                <h4 className="font-headline font-black text-xl uppercase italic">Plyometric Power</h4>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}