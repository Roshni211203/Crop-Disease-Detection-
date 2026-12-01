import { Cpu, FlaskConical } from 'lucide-react';
import DetectionWorkspace from '../components/DetectionWorkspace';
import { AI_MODELS } from '../data/cropDiseases';

export default function DetectPage({
  selectedCrop,
  onSelectCrop,
  selectedModel,
  onSelectModel,
  result,
  onPredictionComplete,
}) {
  return (
    <div className="bg-[#f4f8f5] pb-12">
      {/* Page Header Banner */}
      <div className="bg-gradient-to-r from-[#0f4722] to-[#1a7436] py-8 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-lime-200">
              <FlaskConical className="h-3.5 w-3.5" />
              <span>AI Vision Lab</span>
            </div>
            <h1 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
              Crop Disease Detection &amp; Grad-CAM Analysis
            </h1>
            <p className="mt-1 text-sm text-emerald-100/90">
              Upload a leaf image, choose a deep learning backbone, and inspect live softmax predictions.
            </p>
          </div>
          <div className="rounded-xl border border-emerald-300/30 bg-emerald-950/40 px-4 py-2.5 text-xs backdrop-blur-xs">
            <div className="font-semibold text-lime-300">Active Backbone</div>
            <div className="mt-0.5 font-bold text-white">
              {AI_MODELS.find((m) => m.id === selectedModel)?.name}
            </div>
          </div>
        </div>
      </div>

      {/* Main Detection & Result Workspace */}
      <div className="pt-4">
        <DetectionWorkspace
          selectedCrop={selectedCrop}
          onSelectCrop={onSelectCrop}
          selectedModel={selectedModel}
          onSelectModel={onSelectModel}
          result={result}
          onPredictionComplete={onPredictionComplete}
        />
      </div>

      {/* Model Architecture Comparison Strip */}
      <section className="mx-auto mt-4 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Cpu className="h-5 w-5 text-[#167a34]" />
            <h2 className="font-display text-base font-bold text-slate-900">
              Available Deep Learning Backbones
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {AI_MODELS.map((model) => {
              const isSelected = model.id === selectedModel;
              return (
                <button
                  key={model.id}
                  type="button"
                  onClick={() => onSelectModel(model.id)}
                  className={`cursor-pointer rounded-xl border p-4 text-left transition ${
                    isSelected
                      ? 'border-[#1a8238] bg-emerald-50/60 ring-1 ring-[#1a8238]'
                      : 'border-slate-200 bg-slate-50/40 hover:border-emerald-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold text-slate-900">
                      {model.name}
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                      {model.accuracy}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-4 text-xs text-slate-600">
                    <span>F1: {model.f1}</span>
                    <span>Params: {model.params}</span>
                    <span>Latency: {model.latency}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
