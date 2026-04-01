"use client";
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

const sportRegistry = [
    { id: 'football', label: 'Football', icon: 'sports_soccer', color: '#cafd00', theme: 'text-primary' },
    { id: 'cricket', label: 'Cricket', icon: 'sports_cricket', color: '#d4af37', theme: 'text-cricket-gold' },
    { id: 'basketball', label: 'Basketball', icon: 'sports_basketball', color: '#FF5F1F', theme: 'text-basketball-orange' },
    { id: 'swimming', label: 'Swimming', icon: 'pool', color: '#00fdf2', theme: 'text-swimming-cyan' },
    { id: 'badminton', label: 'Badminton', icon: 'sports_tennis', color: '#cafd00', theme: 'text-primary' },
    { id: 'tt', label: 'Table Tennis', icon: 'table_restaurant', color: '#ff7351', theme: 'text-secondary' },
];

export default function SportLibrary() {
    const params = useParams();
    const activeSport = params.sport || 'football';

    // Find current sport metadata
    const current = sportRegistry.find(s => s.id === activeSport) || sportRegistry[0];

    return (
        <div className="min-h-screen bg-background transition-all duration-700">

            {/* 1. THE SPORT SELECTOR (The Sub-Nav) */}
            <nav className="fixed top-20 w-full z-30 bg-surface/80 backdrop-blur-md border-b border-white/5 overflow-x-auto no-scrollbar">
                <div className="flex justify-center min-w-max px-8 py-4 gap-4 md:gap-12">
                    {sportRegistry.map((sport) => (
                        <Link
                            key={sport.id}
                            href={`/library/${sport.id}`}
                            className={`flex items-center gap-2 group transition-all ${activeSport === sport.id ? 'opacity-100' : 'opacity-30 hover:opacity-100'}`}
                        >
                            <span className={`material-symbols-outlined text-xl`} style={{ color: activeSport === sport.id ? sport.color : 'white' }}>
                                {sport.icon}
                            </span>
                            <span className={`font-headline font-black uppercase italic text-xs tracking-tighter ${activeSport === sport.id ? 'text-white' : 'text-white/50'}`}>
                                {sport.label}
                            </span>
                            {activeSport === sport.id && (
                                <div className="h-1 w-full absolute -bottom-4 left-0 transition-all" style={{ backgroundColor: sport.color }}></div>
                            )}
                        </Link>
                    ))}
                </div>
            </nav>

            {/* 2. THE COLOR WASH HERO */}
            <section className="relative h-[70vh] flex items-end pt-40 overflow-hidden">
                {/* Dynamic Background Wash */}
                <div
                    className="absolute inset-0 z-0 opacity-20 transition-colors duration-1000"
                    style={{ backgroundColor: current.color }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-0" />

                <div className="relative z-10 p-12 w-full max-w-7xl mx-auto space-y-4">
                    <div className="flex items-center gap-4">
                        <span className="h-[2px] w-12 bg-white/20"></span>
                        <span className="font-label font-bold uppercase tracking-[0.5em] text-[10px] text-white/50">Module Terminal // 0{sportRegistry.indexOf(current) + 1}</span>
                    </div>
                    <h1 className="text-8xl md:text-[10rem] font-black font-headline uppercase italic tracking-tighter leading-[0.8] mb-4">
                        {current.label} <br />
                        <span style={{ color: current.color }}>Library</span>
                    </h1>
                </div>
            </section>

            {/* 3. PERFORMANCE GRID */}
            <main className="max-w-7xl mx-auto px-12 py-20 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-surface-container-high p-10 border border-white/5 metric-clip group hover:border-white/20 transition-all">
                    <h3 className="font-headline font-black text-3xl uppercase italic mb-6">Drill Alpha: Explosive Response</h3>
                    <p className="text-white/40 font-body leading-relaxed mb-8">
                        Targeted neuro-muscular activation specifically calibrated for the biomechanical demands of {current.label}.
                    </p>
                    <button className="w-full py-4 font-headline font-black uppercase italic transition-all group-hover:scale-105" style={{ backgroundColor: current.color, color: '#0d0f0f' }}>
                        INITIALIZE PROTOCOL
                    </button>
                </div>

                <div className="bg-[#121414] p-10 border border-white/5 metric-clip flex flex-col justify-between">
                    <div>
                        <h3 className="font-headline font-black text-3xl uppercase italic text-white/20">Metric Thresholds</h3>
                        <ul className="mt-6 space-y-4 font-label uppercase text-xs font-bold tracking-widest">
                            <li className="flex justify-between border-b border-white/5 pb-2"><span>Target HR:</span> <span style={{ color: current.color }}>165 BPM</span></li>
                            <li className="flex justify-between border-b border-white/5 pb-2"><span>Intensity:</span> <span style={{ color: current.color }}>Elite</span></li>
                            <li className="flex justify-between border-b border-white/5 pb-2"><span>Focus:</span> <span style={{ color: current.color }}>Power Production</span></li>
                        </ul>
                    </div>
                </div>
            </main>
        </div>
    );
}