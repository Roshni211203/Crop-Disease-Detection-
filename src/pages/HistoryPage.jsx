import {
  Activity,
  BarChart3,
  CheckCircle2,
  Clock,
  LayoutDashboard,
  LogOut,
  Search,
  User,
} from 'lucide-react';
import { useState } from 'react';
import { AI_MODELS } from '../data/cropDiseases';

export default function HistoryPage({
  history,
  onSelectHistoryItem,
  user,
  onOpenAuth,
  onLogout,
}) {
  const [dashboardTab, setDashboardTab] = useState('history');
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const healthyCount = history.filter((h) => h.status === 'Healthy').length;
  const infectedCount = history.length - healthyCount;
  const healthyPct = history.length
    ? Math.round((healthyCount / history.length) * 100)
    : 0;

  const filteredHistory = history.filter((item) => {
    const matchesStatus =
      statusFilter === 'All' || item.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.disease.toLowerCase().includes(q) ||
      item.crop.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const sidebarItems = [
    { id: 'history', label: 'Prediction History', icon: Clock },
    { id: 'metrics', label: 'ML Model Metrics', icon: BarChart3 },
    { id: 'profile', label: 'Farmer Profile', icon: User },
  ];

  return (
    <div className="bg-[#f4f8f5] pb-14">
      {/* Page Header Banner */}
      <div className="bg-gradient-to-r from-[#0f4722] to-[#1a7436] py-8 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-lime-200">
            <LayoutDashboard className="h-3.5 w-3.5" />
            <span>Analytics &amp; Scan Logs</span>
          </div>
          <h1 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
            Prediction History &amp; User Dashboard
          </h1>
          <p className="mt-1 text-sm text-emerald-100/90">
            Inspect past crop diagnoses, filter by infection status, and review deep learning model benchmarks.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* KPI Summary Cards */}
        <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm">
            <div className="text-xs font-semibold text-slate-500">Total Scans</div>
            <div className="mt-1 font-display text-2xl font-extrabold text-slate-900">
              {history.length}
            </div>
          </div>
          <div className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm">
            <div className="text-xs font-semibold text-slate-500">Healthy Crops</div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-display text-2xl font-extrabold text-emerald-700">
                {healthyCount}
              </span>
              <span className="text-xs font-semibold text-emerald-600">
                ({healthyPct}%)
              </span>
            </div>
          </div>
          <div className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm">
            <div className="text-xs font-semibold text-slate-500">Infected Alerts</div>
            <div className="mt-1 font-display text-2xl font-extrabold text-amber-600">
              {infectedCount}
            </div>
          </div>
          <div className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm">
            <div className="text-xs font-semibold text-slate-500">Primary Model</div>
            <div className="mt-1 flex items-center gap-1.5 font-display text-base font-extrabold text-slate-900">
              <Activity className="h-4 w-4 text-[#167a34]" />
              <span>EfficientNet-B4</span>
            </div>
          </div>
        </div>

        {/* Main Dashboard Panel */}
        <div className="flex flex-col overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-sm md:flex-row">
          {/* Dark Green Sidebar */}
          <aside className="flex flex-row justify-between bg-[#152822] p-3 text-emerald-100 md:w-56 md:flex-col md:p-4">
            <div className="flex flex-row gap-1.5 md:flex-col">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                const active = dashboardTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setDashboardTab(item.id)}
                    className={`flex cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition sm:text-sm ${
                      active
                        ? 'bg-[#1a7834] text-white shadow-sm'
                        : 'text-emerald-100/80 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => (user ? onLogout() : onOpenAuth('login'))}
              className="hidden cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-emerald-200/80 transition hover:bg-white/10 hover:text-white md:flex"
            >
              <LogOut className="h-4 w-4 shrink-0" />
              <span>{user ? 'Logout' : 'Sign In'}</span>
            </button>
          </aside>

          {/* Content Area */}
          <div className="flex-1 p-5 sm:p-6">
            {dashboardTab === 'history' && (
              <div>
                <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="font-display text-lg font-bold text-slate-900">
                      My Prediction History
                    </h2>
                    <p className="text-xs text-slate-500">
                      Click any record to open its full diagnosis in the Detection Lab.
                    </p>
                  </div>

                  {/* Search & Status Filter */}
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative">
                      <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search crop or disease..."
                        className="rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs outline-none focus:border-[#1a8238] focus:bg-white"
                      />
                    </div>
                    {['All', 'Healthy', 'Infected'].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStatusFilter(st)}
                        className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition ${
                          statusFilter === st
                            ? 'bg-[#1a8238] text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredHistory.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-200 py-10 text-center text-sm text-slate-500">
                    No matching prediction records found.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredHistory.map((item) => {
                      const isHealthy = item.status === 'Healthy';
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => onSelectHistoryItem(item)}
                          className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl border border-slate-200/90 bg-slate-50/40 p-3 text-left transition hover:border-emerald-300 hover:bg-white hover:shadow-sm"
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <img
                              src={item.image}
                              alt={item.disease}
                              className="h-14 w-14 shrink-0 rounded-xl object-cover ring-1 ring-slate-200"
                            />
                            <div className="min-w-0">
                              <div className="truncate font-display text-sm font-bold text-slate-900 sm:text-base">
                                {item.disease}
                              </div>
                              <div className="text-xs text-slate-500">
                                {item.crop} • {item.date} • Confidence: {item.confidence}%
                              </div>
                            </div>
                          </div>

                          <span
                            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                              isHealthy
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'bg-amber-100 text-amber-700'
                            }`}
                          >
                            {isHealthy && <CheckCircle2 className="h-3.5 w-3.5" />}
                            {item.status}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {dashboardTab === 'metrics' && (
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Deep Learning Model Benchmarks
                </h2>
                <p className="mb-4 text-xs text-slate-500">
                  Evaluated on 38 PlantVillage classes (54,305 leaf images, 80/20 stratified split).
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {AI_MODELS.map((m) => (
                    <div
                      key={m.id}
                      className="rounded-xl border border-slate-200 bg-slate-50/50 p-4"
                    >
                      <div className="font-display text-sm font-bold text-slate-900">
                        {m.name}
                      </div>
                      <div className="mt-2 font-display text-2xl font-extrabold text-emerald-700">
                        {m.accuracy}
                      </div>
                      <div className="mt-2 space-y-1 text-xs text-slate-600">
                        <div>Macro F1-Score: {m.f1}</div>
                        <div>Parameters: {m.params}</div>
                        <div>Avg Inference: {m.latency}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {dashboardTab === 'profile' && (
              <div className="max-w-md rounded-xl border border-slate-200 bg-slate-50/40 p-5">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 font-display text-lg font-bold text-emerald-800">
                    {(user?.name || 'Guest Farmer')[0]}
                  </div>
                  <div>
                    <div className="font-display text-base font-bold text-slate-900">
                      {user ? user.name : 'Guest Agronomist'}
                    </div>
                    <div className="text-xs text-slate-500">
                      {user ? user.email : 'Sign in to sync your farm scans'}
                    </div>
                  </div>
                </div>
                {!user && (
                  <button
                    type="button"
                    onClick={() => onOpenAuth('login')}
                    className="mt-4 cursor-pointer rounded-full bg-[#1a8238] px-5 py-2 text-xs font-bold text-white hover:bg-[#156b2e]"
                  >
                    Sign In / Create Account
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
