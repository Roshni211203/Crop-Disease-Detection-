import {
  CheckCircle2,
  Droplets,
  ShieldAlert,
  Sprout,
  Sun,
} from 'lucide-react';
import { useState } from 'react';
import { CROP_OPTIONS } from '../data/cropDiseases';

const CROP_CARE_DATA = {
  Tomato: {
    watering: 'Water deeply at the base early morning; avoid wetting foliage.',
    soil: 'Well-drained loamy soil, pH 6.0–6.8 with organic compost.',
    sunlight: '6–8 hours of direct sunlight daily with 60 cm plant spacing.',
    tips: [
      'Use disease resistant seeds (e.g., Late Blight & Verticillium resistant)',
      'Avoid over-watering and evening overhead sprinklers',
      'Keep farm clean and prune lower leaves touching the soil',
      'Rotate away from potatoes and peppers for 2–3 seasons',
    ],
  },
  Potato: {
    watering: 'Consistent soil moisture during tuber initiation; avoid waterlogging.',
    soil: 'Loose, acidic-to-neutral sandy loam, pH 5.5–6.5.',
    sunlight: 'Full sun with hilled soil mounds to protect developing tubers.',
    tips: [
      'Plant certified disease-free seed tubers only',
      'Avoid over-watering to prevent Phytophthora infestans outbreaks',
      'Keep farm clean and remove volunteer potato plants',
      'Apply preventative copper fungicide during prolonged humid weather',
    ],
  },
  'Corn (Maize)': {
    watering: '1–1.5 inches per week, critical during silking and tasseling.',
    soil: 'Deep fertile soil rich in nitrogen, pH 5.8–7.0.',
    sunlight: 'Full sun; plant in blocks for optimal wind pollination.',
    tips: [
      'Select hybrids resistant to Gray Leaf Spot and Northern Leaf Blight',
      'Avoid dense planting to maintain canopy airflow',
      'Keep farm clean by incorporating or removing infected crop residue',
    ],
  },
  Apple: {
    watering: 'Drip irrigation around the drip-line; avoid trunk saturation.',
    soil: 'Well-drained sandy loam, pH 6.0–6.5.',
    sunlight: 'Full sun; annual dormant pruning for open-center airflow.',
    tips: [
      'Prune dead or scab-infected branches during winter dormancy',
      'Rake and destroy fallen leaves in autumn to break fungal cycles',
      'Apply dormant oil and sulfur sprays before bud break',
    ],
  },
  Rice: {
    watering: 'Controlled alternate wetting and drying (AWD) irrigation.',
    soil: 'Clayey or silty loam capable of retaining moisture, pH 5.5–6.5.',
    sunlight: 'High solar radiation during grain-filling stage.',
    tips: [
      'Use blast-resistant certified paddy varieties',
      'Avoid excessive nitrogen fertilization which softens leaf tissue',
      'Maintain clean bunds and weed-free field margins',
    ],
  },
  'Pepper Bell': {
    watering: 'Moderate even moisture; mulch to prevent blossom-end rot.',
    soil: 'Warm, well-drained loam rich in calcium, pH 6.0–6.8.',
    sunlight: '6–8 hours full sun; light afternoon shade in extreme heat.',
    tips: [
      'Treat seeds with hot-water or bio-priming before sowing',
      'Avoid working in wet fields to stop bacterial leaf spot spread',
      'Sanitize stakes and pruning shears between rows',
    ],
  },
  Grape: {
    watering: 'Deep, infrequent drip irrigation; avoid wet clusters.',
    soil: 'Well-drained gravelly or sandy loam, pH 5.5–6.5.',
    sunlight: 'Full sun on south-facing trellises for rapid morning dew drying.',
    tips: [
      'Train vines on high trellises for maximum air circulation',
      'Remove excess shoots around fruit zones to prevent downy mildew',
      'Keep vineyard floor clean of mummified berries',
    ],
  },
};

export default function CropCarePage({ selectedCrop, onSelectCrop }) {
  const [activeCrop, setActiveCrop] = useState(selectedCrop || 'Tomato');
  const guide = CROP_CARE_DATA[activeCrop] || CROP_CARE_DATA.Tomato;

  const handleCropTab = (crop) => {
    setActiveCrop(crop);
    onSelectCrop(crop);
  };

  return (
    <div className="bg-[#f4f8f5] pb-14">
      {/* Page Header Banner */}
      <div className="bg-gradient-to-r from-[#0f4722] to-[#1a7436] py-8 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-lime-200">
            <Sprout className="h-3.5 w-3.5" />
            <span>Agronomy &amp; Prevention</span>
          </div>
          <h1 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
            Smart Crop Care &amp; Prevention Guide
          </h1>
          <p className="mt-1 text-sm text-emerald-100/90">
            Select a crop below to view tailored prevention protocols, irrigation rules, and soil hygiene tips.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Crop Tabs */}
        <div className="mb-6 flex flex-wrap gap-2">
          {CROP_OPTIONS.map((crop) => {
            const active = activeCrop === crop;
            return (
              <button
                key={crop}
                type="button"
                onClick={() => handleCropTab(crop)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  active
                    ? 'bg-[#1a8238] text-white shadow-sm'
                    : 'border border-emerald-100 bg-white text-slate-700 hover:border-emerald-300'
                }`}
              >
                {crop}
              </button>
            );
          })}
        </div>

        {/* Main Prevention Card */}
        <div className="relative overflow-hidden rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-2/5 md:block">
            <img
              src="/images/crop-care-sprout.jpg"
              alt="Healthy crop seedlings"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
          </div>

          <div className="relative z-10 max-w-xl">
            <h2 className="font-display text-xl font-extrabold text-[#145d2a] sm:text-2xl">
              {activeCrop} — Prevention Checklist
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Recommended field practices to minimize fungal and bacterial infections.
            </p>

            <ul className="mt-5 space-y-3">
              {guide.tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1a8238]" />
                  <span className="text-sm font-medium text-slate-800">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 3 Environmental Parameter Cards */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
              <Droplets className="h-5 w-5" />
            </div>
            <h3 className="font-display text-base font-bold text-slate-900">
              Irrigation Protocol
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              {guide.watering}
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Sun className="h-5 w-5" />
            </div>
            <h3 className="font-display text-base font-bold text-slate-900">
              Sunlight &amp; Spacing
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              {guide.sunlight}
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#167a34]">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <h3 className="font-display text-base font-bold text-slate-900">
              Soil &amp; pH Health
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              {guide.soil}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
