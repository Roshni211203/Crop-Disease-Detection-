import { ArrowRight, Cpu } from 'lucide-react';

export default function HeroSection({ onGetStarted }) {
  return (
    <section id="home" className="relative overflow-hidden bg-[#0c3b1c]">
      {/* Background Hero Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-farm.jpg"
          alt="Farmer using AI crop disease detection in field"
          className="h-full w-full object-cover object-center"
        />
        {/* Left-to-right gradient for crisp text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a3618]/92 via-[#0f4922]/65 to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-16 sm:px-6 sm:pb-28 sm:pt-20 lg:px-8 lg:pb-32 lg:pt-24">
        <div className="max-w-xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-950/60 px-3.5 py-1 text-xs font-medium text-emerald-100 backdrop-blur-sm">
            <Cpu className="h-3.5 w-3.5 text-lime-300" />
            <span>Deep Learning CNN • 38 PlantVillage Classes • 98.4% Accuracy</span>
          </div>

          <h1 className="font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-[54px]">
            Healthy Crops,
            <br />
            Prosperous Farmers
          </h1>

          <p className="mt-4 max-w-md text-base leading-relaxed text-emerald-50/95 sm:text-lg">
            Upload a leaf image and let AI detect diseases in your crops with instant
            confidence scores and treatment guidance.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              onClick={onGetStarted}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#229a3b] px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-950/30 ring-1 ring-lime-300/40 transition-all hover:bg-[#1e8834] hover:shadow-xl active:scale-[0.99]"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>

      {/* Curved White Wave Bottom Transition */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 leading-none">
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-full sm:h-14 lg:h-16"
          preserveAspectRatio="none"
        >
          <path
            d="M0 32C260 68 520 72 780 44C1040 16 1260 10 1440 32V72H0V32Z"
            fill="#f4f8f5"
          />
        </svg>
      </div>
    </section>
  );
}
