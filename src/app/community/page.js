export default function CommunityPage() {
    return (
        <div className="pt-24 pb-24 px-6 min-h-screen bg-background">
            <div className="max-w-7xl mx-auto space-y-12">
                <header>
                    <h1 className="text-6xl font-black font-headline uppercase italic tracking-tighter text-white">
                        Global <span className="text-primary">Arena</span>
                    </h1>
                    <p className="text-white/50 mt-2 font-label uppercase tracking-widest text-xs">Season 04 • The Resurrection</p>
                </header>

                <section className="bg-surface-container-high border border-white/5 p-8 metric-clip">
                    <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
                        <h2 className="font-headline font-black text-2xl uppercase italic">Leaderboard</h2>
                        <span className="text-primary font-label text-xs font-bold uppercase tracking-widest">Live Updates</span>
                    </div>

                    <div className="space-y-4">
                        {[1, 2, 3].map((rank) => (
                            <div key={rank} className="flex items-center justify-between p-4 bg-black/20 hover:bg-white/5 transition-colors group cursor-pointer">
                                <div className="flex items-center gap-6">
                                    <span className="text-4xl font-black font-headline italic text-white/10 group-hover:text-primary/20 transition-colors">0{rank}</span>
                                    <div>
                                        <p className="font-headline font-bold uppercase">Athlete_User_{rank * 42}</p>
                                        <p className="text-[10px] font-label text-white/30 uppercase">Power Output: {900 - (rank * 50)}W</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-headline font-black text-primary italic">RANK UP</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}