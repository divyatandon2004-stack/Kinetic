import Link from 'next/link';

export default function FuelPage() {
    const protocols = [
        { type: "Pre-Workout", title: "Glycogen Loading", time: "2H Before", carbs: "60g", focus: "Slow-release energy" },
        { type: "Post-Workout", title: "Anabolic Window", time: "30M After", carbs: "40g", focus: "Muscle protein synthesis" },
    ];

    return (
        <div className="pt-24 pb-24 px-6 min-h-screen bg-background">
            <div className="max-w-7xl mx-auto space-y-12">

                {/* Header */}
                <header className="space-y-2">
                    <h1 className="text-6xl font-black font-headline uppercase tracking-tighter italic">
                        Fuel <span className="text-primary">&</span> Recovery
                    </h1>
                    <p className="text-on-surface-variant font-body text-lg max-w-2xl">
                        Precision-engineered nutrition protocols based on your training load and metabolic rate.
                    </p>
                </header>

                {/* Nutrition Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {protocols.map((p, i) => (
                        <div key={i} className="bg-surface-container-high border border-white/5 p-8 metric-clip group hover:border-primary/50 transition-colors">
                            <span className="text-primary font-label text-xs uppercase tracking-widest font-bold">{p.type}</span>
                            <h3 className="text-3xl font-black font-headline uppercase italic mt-2">{p.title}</h3>
                            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/5 pt-6">
                                <div>
                                    <p className="text-[10px] text-white/30 uppercase font-label">Timing</p>
                                    <p className="font-headline font-bold uppercase">{p.time}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] text-white/30 uppercase font-label">Carbs</p>
                                    <p className="font-headline font-bold uppercase text-primary">{p.carbs}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] text-white/30 uppercase font-label">Focus</p>
                                    <p className="font-headline font-bold uppercase text-xs">{p.focus}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Sleep Protocol Section */}
                <section className="bg-primary p-12 metric-clip text-background flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="space-y-4">
                        <h2 className="text-5xl font-black font-headline uppercase italic leading-none">Sleep <br />Protocol</h2>
                        <p className="font-label font-bold uppercase tracking-wider">Target: 8.5 Hours • Current: 7.2</p>
                    </div>
                    <div className="bg-black/10 p-8 border border-black/10 flex flex-col items-center">
                        <span className="material-symbols-outlined text-6xl">bedtime</span>
                        <p className="font-headline font-black text-4xl mt-2 uppercase tracking-tighter">84% Quality</p>
                    </div>
                </section>

            </div>
        </div>
    );
}