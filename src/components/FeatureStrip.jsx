import { Activity, BookOpen, ShieldCheck, TrendingUp } from 'lucide-react';

const FEATURES = [
  {
    title: 'AI Prediction',
    subtitle: 'in Seconds',
    icon: Activity,
  },
  {
    title: 'Treatment',
    subtitle: 'Guidance',
    icon: ShieldCheck,
  },
  {
    title: 'Disease',
    subtitle: 'Information',
    icon: BookOpen,
  },
  {
    title: 'Better Yield',
    subtitle: 'Smart Insights',
    icon: TrendingUp,
  },
];

export default function FeatureStrip() {
  return (
    <section className="relative z-10 -mt-3 bg-[#f4f8f5] pb-6 pt-2">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="flex items-center gap-3.5 rounded-2xl border border-emerald-100/90 bg-white px-4 py-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:px-5"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#1b7f36] ring-1 ring-emerald-200/70">
                  <Icon className="h-6 w-6" strokeWidth={2.1} />
                </div>
                <div className="leading-snug">
                  <div className="font-display text-sm font-bold text-slate-900 sm:text-base">
                    {feat.title}
                  </div>
                  <div className="text-xs font-medium text-slate-500 sm:text-sm">
                    {feat.subtitle}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
