import Link from 'next/link';

// 1. Data Structure: Centralized metrics for easy API integration later
const metrics = [
  {
    label: "Top Speed",
    value: "32.4",
    unit: "KM/H",
    icon: "speed",
    trend: "+4% vs last week",
    isPositive: true
  },
  {
    label: "Peak Power",
    value: "842",
    unit: "WATTS",
    icon: "bolt",
    trend: "PR reached Tuesday",
    isPositive: true
  },
  {
    label: "Recovery",
    value: "92",
    unit: "%",
    icon: "rebase_edit",
    trend: "Optimal state for PR",
    link: "/fuel",
    isPositive: null
  },
];

export default function DashboardPage() {
  return (
    <div className="pt-24 pb-24 md:pb-8 px-6 min-h-screen bg-background selection:bg-primary selection:text-background">
      <div className="max-w-7xl mx-auto space-y-10">

        {/* 2. Header: Kinetic Intelligence Branding */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8 gap-4">
          <div className="space-y-1">
            <h1 className="text-5xl font-black font-headline uppercase tracking-tighter text-white italic">
              Performance <span className="text-primary">Intelligence</span>
            </h1>
            <p className="text-white/40 font-label text-xs uppercase tracking-[0.4em]">Biometric Data Stream // Terminal 0.1</p>
          </div>
          <div className="flex items-center gap-3 bg-surface-container-high px-4 py-2 rounded-full border border-white/5">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
            <span className="font-label text-[10px] text-primary uppercase tracking-widest font-bold">Sync: Live</span>
          </div>
        </div>

        {/* 3. Hero Stats Bento Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {metrics.map((item, index) => {
            const Wrapper = item.link ? Link : 'div';
            return (
              <Wrapper
                key={index}
                href={item.link || "#"}
                className={`bg-surface-container-high p-7 relative overflow-hidden flex flex-col justify-between group border border-white/5 transition-all duration-300 hover:border-primary/30 ${item.link ? 'cursor-pointer hover:bg-[#1d2020]' : ''}`}
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 15% 100%)' }}
              >
                <div className="space-y-2 relative z-10">
                  <span className="text-primary font-label text-[10px] uppercase tracking-[0.3em] font-black">{item.label}</span>
                  <h3 className="text-6xl font-black font-headline tracking-tighter text-white flex items-baseline gap-2 group-hover:translate-x-1 transition-transform">
                    {item.value} <span className="text-xl font-medium text-white/20 italic">{item.unit}</span>
                  </h3>
                </div>

                <div className="mt-8 flex items-center gap-2 relative z-10">
                  <span className="material-symbols-outlined text-primary/60 text-lg">{item.icon}</span>
                  <span className="font-label text-[10px] uppercase font-bold text-white/40 group-hover:text-primary transition-colors">{item.trend}</span>
                </div>

                {/* Decorative Background Icon */}
                <span className="absolute -right-4 -bottom-4 text-8xl material-symbols-outlined opacity-[0.02] group-hover:opacity-[0.05] transition-opacity pointer-events-none">
                  {item.icon}
                </span>
              </Wrapper>
            );
          })}

          {/* Monthly Volume Card: High Contrast */}
          <div
            className="bg-primary p-7 flex flex-col justify-between text-background group transition-all duration-500 hover:brightness-110"
            style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 15% 100%)' }}
          >
            <div className="space-y-1">
              <span className="font-label text-[10px] uppercase tracking-[0.3em] font-black opacity-60">Total Volume</span>
              <h3 className="text-5xl font-black font-headline tracking-tighter italic">142.5<span className="text-lg ml-1">HR</span></h3>
            </div>
            <div className="mt-6 flex items-end gap-1.5 h-16">
              {[30, 50, 80, 60, 95, 40, 75].map((h, i) => (
                <div
                  key={i}
                  className="bg-background/20 w-full transition-all duration-700 group-hover:bg-background/40"
                  style={{ height: `${h}%` }}
                ></div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Deep Analysis Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Progress Chart Card */}
          <section className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-black font-headline uppercase tracking-tight text-white italic">Monthly Variance</h2>
              <div className="flex gap-2">
                <div className="w-3 h-3 bg-primary rounded-sm"></div>
                <span className="font-label text-[10px] uppercase text-white/40 font-bold">Projected</span>
              </div>
            </div>

            <div className="bg-surface-container-high p-8 rounded-2xl h-[420px] border border-white/5 relative overflow-hidden group">
              {/* Dynamic SVG with Gradient */}
              <svg className="absolute inset-0 w-full h-full p-12 overflow-visible" viewBox="0 0 400 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#cafd00" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#cafd00" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* Area Fill */}
                <path
                  d="M0,80 L50,60 L100,65 L150,40 L200,45 L250,10 L300,25 L350,5 L400,10 V100 H0 Z"
                  fill="url(#chartFill)"
                  className="transition-all duration-1000 group-hover:opacity-40"
                />
                {/* Main Line */}
                <path
                  d="M0,80 L50,60 L100,65 L150,40 L200,45 L250,10 L300,25 L350,5 L400,10"
                  fill="none"
                  stroke="#cafd00"
                  strokeWidth="3"
                  className="drop-shadow-[0_0_8px_rgba(202,253,0,0.4)]"
                />
              </svg>

              {/* Grid Lines for that 'HUD' feel */}
              <div className="absolute inset-0 grid grid-cols-8 grid-rows-4 opacity-[0.03] pointer-events-none">
                {[...Array(32)].map((_, i) => <div key={i} className="border-[0.5px] border-white"></div>)}
              </div>
            </div>
          </section>

          {/* Recent Activity Log */}
          <section className="space-y-6">
            <h2 className="text-2xl font-black font-headline uppercase tracking-tight text-white italic">Activity Logs</h2>
            <div className="space-y-3">
              {[
                { time: "Today 06:30", activity: "HIIT Sprint Protocol", stat: "740 KCAL", active: true },
                { time: "Yesterday 18:00", activity: "Plyometric Power", stat: "520 KCAL", active: false },
                { time: "28 Mar 07:15", activity: "Agility Drill Set", stat: "610 KCAL", active: false },
              ].map((log, i) => (
                <div
                  key={i}
                  className={`p-5 border border-white/5 transition-all cursor-pointer group ${log.active ? 'bg-white/5 border-l-4 border-l-primary' : 'bg-transparent opacity-50 hover:opacity-100 hover:bg-white/5'}`}
                >
                  <p className={`text-[10px] font-label uppercase tracking-widest font-black mb-1 ${log.active ? 'text-primary' : 'text-white/40'}`}>
                    {log.time}
                  </p>
                  <div className="flex justify-between items-center">
                    <h4 className="font-headline font-bold uppercase text-lg group-hover:text-white transition-colors">{log.activity}</h4>
                    <span className="font-label text-[10px] font-bold text-white/30">{log.stat}</span>
                  </div>
                </div>
              ))}
              <button className="w-full py-4 border border-dashed border-white/10 font-label text-[10px] uppercase tracking-widest text-white/30 hover:border-primary/50 hover:text-primary transition-all">
                Load Archive — Terminal.log
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}