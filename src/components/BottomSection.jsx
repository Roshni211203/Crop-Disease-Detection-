import {
  BarChart3,
  CheckCircle2,
  Clock,
  LayoutDashboard,
  LogOut,
  Sprout,
  User,
} from 'lucide-react';
import { useState } from 'react';
import { AI_MODELS } from '../data/cropDiseases';

export default function BottomSection({
  result,
  history,
  onSelectHistoryItem,
  user,
  onOpenAuth,
  onLogout,
}) {
  const [dashboardTab, setDashboardTab] = useState('history');

  const tips = result.prevention || [
    'Use disease resistant seeds',
    'Avoid over-watering',
    'Keep farm clean',
  ];

  const sidebarItems = [
    { id: 'history', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'all-history', label: 'History', icon: Clock },
    { id: 'metrics', label: 'ML Metrics', icon: BarChart3 },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <section id="crop-care" className="bg-[#f4f8f5] pb-12 pt-3">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* LEFT CARD: Crop Care Tips */}
          <div className="relative overflow-hidden rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
            {/* Background Sprout Image blended cleanly on the right */}
            <div className="pointer-events-none absolute inset-y-0 right-0 w-3/5 sm:w-1/2">
              <img
                src="/images/crop-care-sprout.jpg"
                alt="Healthy crop seedlings in soil"
                className="h-full w-full object-cover object-center opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
            </div>

            <div className="relative z-10 max-w-sm">
              {/* Header */}
              <div className="mb-4 flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#167a34] text-white shadow-sm">
                  <Sprout className="h-5 w-5" />
                </div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Crop Care Tips
                </h2>
              </div>

              <h3 className="font-display text-xl font-extrabold text-[#145d2a]">
                Prevention Tips
              </h3>
              <p className="mt-1 text-xs font-medium text-slate-500">
                Tailored guidance for <span className="font-semibold text-slate-700">{result.crop}</span>
              </p>

              <ul className="mt-4 space-y-3">
                {tips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1a8238]" />
                    <span className="text-sm font-medium text-slate-800">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT CARD: User Dashboard */}
          <div
            id="history"
            className="flex flex-col overflow-hidden rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm"
          >
            {/* Header */}
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#167a34] text-white shadow-sm">
                  <LayoutDashboard className="h-5 w-5" />
                </div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  User Dashboard
                </h2>
              </div>
              <span className="text-xs font-medium text-slate-500">
                {history.length} Scans Recorded
              </span>
            </div>

            {/* Inner Split: Dark Green Mini Sidebar + Content */}
            <div className="flex flex-1 flex-col overflow-hidden rounded-xl border border-slate-200/80 sm:flex-row">
              {/* Mini Sidebar */}
              <aside className="flex flex-row justify-between bg-[#152822] p-2.5 text-emerald-100 sm:w-40 sm:flex-col sm:p-3">
                <div className="flex flex-row gap-1 sm:flex-col sm:gap-1.5">
                  {sidebarItems.map((item) => {
                    const Icon = item.icon;
                    const active = dashboardTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setDashboardTab(item.id)}
                        className={`flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-semibold transition ${
                          active
                            ? 'bg-[#1a7834] text-white shadow-sm'
                            : 'text-emerald-100/80 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => (user ? onLogout() : onOpenAuth('login'))}
                  className="hidden cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-semibold text-emerald-200/80 transition hover:bg-white/10 hover:text-white sm:flex"
                >
                  <LogOut className="h-4 w-4 shrink-0" />
                  <span>{user ? 'Logout' : 'Sign In'}</span>
                </button>
              </aside>

              {/* Main Dashboard Area */}
              <div className="flex-1 bg-slate-50/50 p-4">
                {(dashboardTab === 'history' || dashboardTab === 'all-history') && (
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="font-display text-sm font-bold text-slate-900">
                        My Prediction History
                      </h3>
                      <span className="text-[11px] text-slate-500">
                        Click a scan to inspect
                      </span>
                    </div>

                    <div className="space-y-2.5 max-h-[210px] overflow-y-auto pr-1">
                      {history.map((item) => {
                        const isHealthy = item.status === 'Healthy';
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => onSelectHistoryItem(item)}
                            className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-white p-2.5 text-left transition hover:border-emerald-300 hover:shadow-sm"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <img
                                src={item.image}
                                alt={item.disease}
                                className="h-11 w-11 shrink-0 rounded-lg object-cover ring-1 ring-slate-200"
                              />
                              <div className="min-w-0">
                                <div className="truncate text-sm font-bold text-slate-900">
                                  {item.disease}
                                </div>
                                <div className="text-[11px] text-slate-500">
                                  {item.crop} • {item.date}
                                </div>
                              </div>
                            </div>

                            <span
                              className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold ${
                                isHealthy
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : 'bg-amber-100 text-amber-700'
                              }`}
                            >
                              {item.status}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {dashboardTab === 'metrics' && (
                  <div>
                    <h3 className="mb-2.5 font-display text-sm font-bold text-slate-900">
                      Deep Learning Model Benchmarks
                    </h3>
                    <div className="space-y-2">
                      {AI_MODELS.map((m) => (
                        <div
                          key={m.id}
                          className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                        >
                          <div>
                            <div className="font-bold text-slate-800">{m.name}</div>
                            <div className="text-[11px] text-slate-500">
                              Params: {m.params} • Latency: {m.latency}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-emerald-700">{m.accuracy}</div>
                            <div className="text-[11px] text-slate-500">F1: {m.f1}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {dashboardTab === 'profile' && (
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 font-display text-base font-bold text-emerald-800">
                        {(user?.name || 'Guest Farmer')[0]}
                      </div>
                      <div>
                        <div className="font-display text-sm font-bold text-slate-900">
                          {user ? user.name : 'Guest Agronomist'}
                        </div>
                        <div className="text-xs text-slate-500">
                          {user ? user.email : 'Sign in to sync your farm scans'}
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2 text-center text-xs">
                      <div className="rounded-lg bg-slate-50 p-2">
                        <div className="font-bold text-slate-900">{history.length}</div>
                        <div className="text-slate-500">Total Scans</div>
                      </div>
                      <div className="rounded-lg bg-slate-50 p-2">
                        <div className="font-bold text-emerald-700">38 Classes</div>
                        <div className="text-slate-500">PlantVillage CNN</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
