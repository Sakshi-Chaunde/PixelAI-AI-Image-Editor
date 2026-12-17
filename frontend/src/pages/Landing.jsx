import { Link } from 'react-router-dom';
import {
  FiScissors,
  FiMaximize2,
  FiMinimize2,
  FiDroplet,
  FiRepeat,
  FiZap,
  FiCheck,
  FiArrowRight,
} from 'react-icons/fi';
import MainLayout from '../layouts/MainLayout';

const features = [
  {
    icon: FiScissors,
    title: 'AI Background Remover',
    desc: 'Remove backgrounds with studio-grade precision in one click using ClearBackdrop AI.',
    cost: '5 Credits',
  },
  {
    icon: FiMaximize2,
    title: 'Smart Image Resizer',
    desc: 'Resize images to exact dimensions or social presets while locking aspect ratio.',
    cost: '1 Credit',
  },
  {
    icon: FiMinimize2,
    title: 'Lossless & Lossy Compressor',
    desc: 'Shrink file sizes up to 80% without visible quality loss for faster web delivery.',
    cost: '1 Credit',
  },
  {
    icon: FiDroplet,
    title: 'Filters & Effects',
    desc: 'Apply grayscale, sepia, blur, sharpen, and color adjustments instantly.',
    cost: '1 Credit',
  },
  {
    icon: FiRepeat,
    title: 'Format Converter',
    desc: 'Convert seamlessly between PNG, JPG, WEBP, and AVIF formats.',
    cost: '1 Credit',
  },
  {
    icon: FiZap,
    title: 'Cloud Project History',
    desc: 'All processed images are saved in your cloud gallery for instant re-download.',
    cost: 'Included',
  },
];

const packages = [
  { name: 'Starter', price: '₹99', credits: '100 Credits', popular: false, desc: 'Great for quick personal edits' },
  { name: 'Pro', price: '₹299', credits: '350 Credits', popular: true, desc: 'Best for creators & marketers' },
  { name: 'Business', price: '₹699', credits: '1000 Credits', popular: false, desc: 'For teams & high-volume workflows' },
];

export default function Landing() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-primary-purple/20 blur-[140px] rounded-full" />
        </div>

        <div className="relative max-w-5xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-high border border-outline text-xs font-medium text-accent mb-6">
            <FiZap className="w-3.5 h-3.5 text-primary-purple" />
            20 Free Credits on Signup — No Card Required
          </span>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-main-text leading-tight">
            Create. Edit. Transform.{' '}
            <span className="bg-gradient-to-r from-primary-purple to-secondary-blue bg-clip-text text-transparent">
              With AI.
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-secondary-text max-w-2xl mx-auto">
            PixelAI is your all-in-one dark-first AI image studio. Remove backgrounds, resize, compress, apply filters, and convert formats in seconds.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/signup"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-primary-purple to-secondary-blue text-white font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-primary-purple/25"
            >
              Get Started Free
              <FiArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/editor"
              className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-surface-container-high border border-outline text-main-text font-semibold text-sm hover:border-primary-purple/50 transition-colors"
            >
              Open AI Editor
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-outline-variant bg-sidebar-background/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl font-bold text-main-text">Everything you need to edit images</h2>
            <p className="mt-3 text-sm text-secondary-text">
              Powerful AI and cloud image tools designed for speed, precision, and zero clutter.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="p-6 rounded-2xl bg-card-background border border-outline-variant hover:border-primary-purple/50 transition-colors"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-primary-purple/15 text-primary-purple flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-[11px] font-medium text-secondary-text">
                      {f.cost}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-main-text">{f.title}</h3>
                  <p className="mt-2 text-sm text-secondary-text leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-outline-variant">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-main-text mb-12">How PixelAI Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Upload Image', desc: 'Drag & drop JPG, PNG, or WEBP up to 10MB.' },
              { step: '02', title: 'Choose AI Tool', desc: 'Remove background, resize, compress, filter, or convert.' },
              { step: '03', title: 'Compare & Download', desc: 'Inspect before/after and download in full quality.' },
            ].map((item) => (
              <div key={item.step} className="p-6 rounded-2xl bg-card-background border border-outline-variant">
                <span className="text-xs font-bold text-primary-purple tracking-widest">STEP {item.step}</span>
                <h3 className="mt-2 text-lg font-semibold text-main-text">{item.title}</h3>
                <p className="mt-2 text-sm text-secondary-text">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-outline-variant bg-sidebar-background/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-main-text">Simple Pay-As-You-Go Credits</h2>
            <p className="mt-2 text-sm text-secondary-text">Start with 20 free credits. Top up anytime.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={`p-7 rounded-2xl bg-card-background border flex flex-col justify-between ${
                  pkg.popular ? 'border-primary-purple shadow-lg shadow-primary-purple/10' : 'border-outline-variant'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-main-text">{pkg.name}</h3>
                    {pkg.popular && (
                      <span className="px-2.5 py-0.5 rounded-full bg-primary-purple/20 text-primary-purple text-xs font-semibold">
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-secondary-text">{pkg.desc}</p>
                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold text-main-text">{pkg.price}</span>
                    <span className="text-sm text-secondary-text">/ {pkg.credits}</span>
                  </div>
                  <ul className="mt-6 space-y-2.5 text-sm text-secondary-text">
                    <li className="flex items-center gap-2">
                      <FiCheck className="w-4 h-4 text-success" />
                      <span>All 5 AI & image tools</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <FiCheck className="w-4 h-4 text-success" />
                      <span>Cloud project history</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <FiCheck className="w-4 h-4 text-success" />
                      <span>Credits never expire</span>
                    </li>
                  </ul>
                </div>

                <Link
                  to="/pricing"
                  className={`mt-8 block w-full py-2.5 text-center rounded-xl text-sm font-semibold transition-all ${
                    pkg.popular
                      ? 'bg-gradient-to-r from-primary-purple to-secondary-blue text-white hover:opacity-90'
                      : 'bg-surface-container-high text-main-text hover:bg-surface-container-highest'
                  }`}
                >
                  Choose {pkg.name}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
