import {
  ArrowRight,
  BrainCircuit,
  Camera,
  CheckCircle2,
  Cpu,
  Database,
  Eye,
  FileCheck2,
  Layers,
  Leaf,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import FeatureStrip from '../components/FeatureStrip';
import HeroSection from '../components/HeroSection';

const PIPELINE_STEPS = [
  {
    step: '01',
    title: 'Upload Leaf Image',
    description:
      'Capture or drag-and-drop a clear photo of the crop leaf. Images are normalized and resized to 224×224 tensors.',
    icon: Camera,
  },
  {
    step: '02',
    title: 'CNN Feature Extraction',
    description:
      'EfficientNet-B4, ResNet-50, or MobileNetV3 extracts lesion patterns and generates Grad-CAM visual explanations.',
    icon: BrainCircuit,
  },
  {
    step: '03',
    title: 'Diagnosis & Treatment',
    description:
      'Receive softmax confidence scores, pathogen details, targeted treatment steps, and a downloadable report.',
    icon: FileCheck2,
  },
];

const DATASET_STATS = [
  { label: 'Training Leaf Images', value: '54,305+', sub: 'PlantVillage & Field Data' },
  { label: 'Disease Classes', value: '38', sub: 'Across 14+ Crop Species' },
  { label: 'Validation Accuracy', value: '98.4%', sub: 'EfficientNet-B4 Backbone' },
  { label: 'Inference Speed', value: '< 150 ms', sub: 'Real-Time GPU / Edge' },
];

const SUPPORTED_CROPS = [
  {
    crop: 'Tomato',
    diseases: ['Late Blight', 'Early Blight', 'Septoria Leaf Spot', 'Healthy'],
    accuracy: '98.6%',
  },
  {
    crop: 'Potato',
    diseases: ['Early Blight', 'Late Blight', 'Healthy'],
    accuracy: '98.2%',
  },
  {
    crop: 'Corn (Maize)',
    diseases: ['Gray Leaf Spot', 'Common Rust', 'Northern Blight'],
    accuracy: '97.9%',
  },
  {
    crop: 'Apple & Grape',
    diseases: ['Apple Scab', 'Black Rot', 'Downy Mildew'],
    accuracy: '98.1%',
  },
];

const AI_CAPABILITIES = [
  {
    title: 'Explainable AI (Grad-CAM)',
    desc: 'Visualizes exact leaf lesions and necrotic regions that influenced the convolutional neural network prediction.',
    icon: Eye,
  },
  {
    title: 'Multi-Backbone Ensemble',
    desc: 'Switch seamlessly between EfficientNet-B4 for peak accuracy, ResNet-50 for stability, or MobileNetV3 for edge speed.',
    icon: Cpu,
  },
  {
    title: 'Transfer Learning & Augmentation',
    desc: 'Trained with random rotation, color jitter, and cutmix augmentation to handle real-world sunlight and backgrounds.',
    icon: Database,
  },
  {
    title: 'Actionable Agronomy Reports',
    desc: 'Combines deep learning classification with verified fungicide dosages, organic remedies, and prevention checklists.',
    icon: ShieldCheck,
  },
];

export default function HomePage({ onNavigate, historyCount }) {
  return (
    <>
      <HeroSection onGetStarted={() => onNavigate('detect')} />
      <FeatureStrip />

      {/* ML/DL Dataset & Accuracy Stats */}
      <section className="bg-[#f4f8f5] py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 rounded-2xl bg-[#125629] p-6 text-white shadow-md lg:grid-cols-4">
            {DATASET_STATS.map((stat) => (
              <div
                key={stat.label}
                className="border-emerald-700/60 lg:border-r lg:last:border-r-0 lg:px-4"
              >
                <div className="font-display text-2xl font-extrabold text-lime-300 sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm font-bold text-white">{stat.label}</div>
                <div className="text-xs text-emerald-200/80">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How the ML/DL Pipeline Works */}
      <section className="bg-[#f4f8f5] py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                <Layers className="h-3.5 w-3.5" />
                Deep Learning Pipeline
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                How Smart Crop Doctor Works
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('detect')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1a8238] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#156b2e]"
            >
              <span>Open Detection Lab</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {PIPELINE_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-[#167a34] ring-1 ring-emerald-200">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-display text-2xl font-extrabold text-emerald-100">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Supported Crops & Detectable Diseases */}
      <section className="bg-[#f4f8f5] py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                Supported Crops &amp; Disease Coverage
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Pre-trained convolutional classifiers specialized for high-impact agricultural pathogens.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SUPPORTED_CROPS.map((item) => (
              <div
                key={item.crop}
                className="flex flex-col justify-between rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Leaf className="h-4 w-4 text-[#1a8238]" />
                      <h3 className="font-display text-base font-bold text-slate-900">
                        {item.crop}
                      </h3>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                      {item.accuracy}
                    </span>
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {item.diseases.map((d) => (
                      <li
                        key={d}
                        className="flex items-center gap-2 text-xs font-medium text-slate-600"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('detect')}
                  className="mt-4 inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-[#1a8238] hover:underline"
                >
                  <span>Test {item.crop} Leaf</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI & Computer Vision Capabilities */}
      <section className="bg-[#f4f8f5] py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                <Sparkles className="h-3.5 w-3.5" />
                Computer Vision &amp; Deep Learning
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900">
                Built for Real-World Agritech Precision
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {AI_CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.title}
                    className="flex gap-4 rounded-xl border border-slate-100 bg-slate-50/60 p-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-[#145d2a]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-bold text-slate-900 sm:text-base">
                        {cap.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {cap.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Page Jump Cards & Bottom CTA */}
      <section className="bg-[#f4f8f5] pb-12 pt-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Crop Care &amp; Prevention Guide
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Explore crop-specific irrigation, soil hygiene, and disease prevention checklists.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('crop-care')}
                  className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-sm font-bold text-[#1a8238] hover:underline"
                >
                  <span>Explore Crop Care</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <img
                src="/images/crop-care-sprout.jpg"
                alt="Healthy seedlings"
                className="hidden h-24 w-28 shrink-0 rounded-xl object-cover sm:block"
              />
            </div>

            <div className="flex items-center justify-between gap-4 rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Prediction History &amp; ML Metrics
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Review your {historyCount} recorded leaf scans, confidence scores, and CNN benchmarks.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('history')}
                  className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-sm font-bold text-[#1a8238] hover:underline"
                >
                  <span>View History Dashboard</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <img
                src="/images/leaf-healthy.jpg"
                alt="Healthy tomato leaf"
                className="hidden h-24 w-28 shrink-0 rounded-xl object-cover sm:block"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
