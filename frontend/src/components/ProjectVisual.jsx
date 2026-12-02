import {
  Activity,
  CalendarCheck,
  CloudSun,
  Gamepad2,
  GraduationCap,
  Layers,
  ShieldAlert,
  ShoppingBasket,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';

export function ProjectVisual({ type = 'finance-ai', compact = false }) {
  if (type === 'finance-ai') {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-gradient-to-br from-blue-950/70 via-[#0d1124] to-violet-950/70 p-4 ${
          compact ? 'h-40' : 'h-full min-h-[220px]'
        } flex flex-col justify-between`}
      >
        <div
          className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-violet-500/20 blur-2xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -left-10 -bottom-10 w-36 h-36 rounded-full bg-blue-500/20 blur-2xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative flex items-center justify-between text-xs font-mono text-slate-300">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 border border-white/10 text-blue-300">
            <Sparkles className="w-3.5 h-3.5" />
            ML Intelligence Engine
          </span>
          <span className="text-emerald-400 flex items-center gap-1">
            <Activity className="w-3.5 h-3.5" />
            Live on Web
          </span>
        </div>

        <div className="relative my-3 grid grid-cols-3 gap-2 text-[11px] font-mono">
          <div className="rounded-lg bg-black/35 border border-white/10 p-2.5">
            <div className="text-slate-400">Categorizer</div>
            <div className="text-blue-300 font-semibold mt-1">TF-IDF + RF</div>
          </div>
          <div className="rounded-lg bg-black/35 border border-white/10 p-2.5">
            <div className="text-slate-400">Forecast</div>
            <div className="text-violet-300 font-semibold mt-1">Random Forest</div>
          </div>
          <div className="rounded-lg bg-black/35 border border-white/10 p-2.5">
            <div className="text-slate-400">Anomaly</div>
            <div className="text-cyan-300 font-semibold mt-1">Isolation Forest</div>
          </div>
        </div>

        <div className="relative flex items-end gap-1.5 h-10 pt-1" aria-hidden="true">
          {[38, 56, 44, 72, 61, 88, 68, 95, 76, 84].map((height, idx) => (
            <div
              key={idx}
              className="flex-1 rounded-t bg-gradient-to-t from-blue-600/60 to-violet-400/85"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>
    );
  }

  const presets = {
    delivery: {
      icon: UtensilsCrossed,
      gradient: 'from-orange-950/60 via-[#15101b] to-rose-950/60',
      badge: 'Food Delivery + Payments',
      accentText: 'text-orange-300',
      subtitle: 'Django · Flutter · UPI & Razorpay',
    },
    gaming: {
      icon: Gamepad2,
      gradient: 'from-violet-950/65 via-[#101024] to-fuchsia-950/60',
      badge: 'DRF + Supabase + JWT',
      accentText: 'text-fuchsia-300',
      subtitle: 'Flutter · Virtual Wallets & Tournaments',
    },
    attendance: {
      icon: CalendarCheck,
      gradient: 'from-cyan-950/65 via-[#0d1724] to-blue-950/60',
      badge: 'Institutional LMS',
      accentText: 'text-cyan-300',
      subtitle: 'JavaScript · Firebase · Android APK',
    },
    weather: {
      icon: CloudSun,
      gradient: 'from-sky-950/65 via-[#0d1526] to-indigo-950/60',
      badge: 'OpenWeatherMap REST API',
      accentText: 'text-sky-300',
      subtitle: 'Python · CLI & Tkinter Desktop UI',
    },
    fraud: {
      icon: ShieldAlert,
      gradient: 'from-rose-950/55 via-[#131020] to-violet-950/60',
      badge: 'Fraud Classification',
      accentText: 'text-rose-300',
      subtitle: 'Random Forest · Isolation Forest',
    },
    student: {
      icon: GraduationCap,
      gradient: 'from-indigo-950/65 via-[#0e1324] to-blue-950/60',
      badge: 'Logistic Regression & Tree',
      accentText: 'text-indigo-300',
      subtitle: 'Academic Outcome Modeling',
    },
    grocery: {
      icon: ShoppingBasket,
      gradient: 'from-emerald-950/55 via-[#0c171c] to-cyan-950/60',
      badge: 'Django E-Commerce',
      accentText: 'text-emerald-300',
      subtitle: 'Python · Django · Render Cloud',
    },
    portfolio: {
      icon: Layers,
      gradient: 'from-blue-950/65 via-[#0c1122] to-violet-950/65',
      badge: 'React + FastAPI + Firebase',
      accentText: 'text-blue-300',
      subtitle: 'Portfolio & Document Viewer',
    },
  };

  const preset = presets[type] || presets.weather;
  const Icon = preset.icon;

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-gradient-to-br ${preset.gradient} p-4 h-40 flex flex-col justify-between`}
    >
      <div className="flex items-center justify-between">
        <span className={`text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/10 border border-white/10 ${preset.accentText}`}>
          {preset.badge}
        </span>
        <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-200">
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <div>
        <div className="text-xs font-mono text-slate-300">{preset.subtitle}</div>
        <div className="mt-2 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
          <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-blue-500 to-violet-500" />
        </div>
      </div>
    </div>
  );
}
