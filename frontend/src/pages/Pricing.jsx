import { FiCheck, FiZap } from 'react-icons/fi';
import MainLayout from '../layouts/MainLayout';

const plans = [
  { id: 'starter', name: 'Starter', price: '₹99', credits: 100, popular: false, desc: 'Ideal for occasional edits' },
  { id: 'pro', name: 'Pro', price: '₹299', credits: 350, popular: true, desc: 'Best value for creators' },
  { id: 'business', name: 'Business', price: '₹699', credits: 1000, popular: false, desc: 'Built for high-volume teams' },
];

export default function Pricing() {
  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-purple/15 text-primary-purple text-xs font-semibold mb-4">
            <FiZap className="w-3.5 h-3.5" /> Pay-As-You-Go Credits
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-main-text">Simple, Transparent Pricing</h1>
          <p className="mt-3 text-sm text-secondary-text">
            Every new account starts with 20 free credits. Purchase additional credit packs anytime via Razorpay.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`p-7 rounded-2xl bg-card-background border flex flex-col justify-between ${
                plan.popular ? 'border-primary-purple shadow-lg shadow-primary-purple/15' : 'border-outline-variant'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-main-text">{plan.name}</h2>
                  {plan.popular && (
                    <span className="px-2.5 py-0.5 rounded-full bg-primary-purple/20 text-primary-purple text-xs font-semibold">
                      Best Value
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-secondary-text">{plan.desc}</p>
                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold text-main-text">{plan.price}</span>
                  <span className="text-sm text-secondary-text">/ {plan.credits} Credits</span>
                </div>

                <ul className="mt-6 space-y-2.5 text-sm text-secondary-text">
                  <li className="flex items-center gap-2">
                    <FiCheck className="w-4 h-4 text-success" />
                    <span>BG Removal (5 credits/image)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <FiCheck className="w-4 h-4 text-success" />
                    <span>Resize, Compress, Filter, Convert (1 credit)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <FiCheck className="w-4 h-4 text-success" />
                    <span>Cloudinary storage & history</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                disabled
                className={`mt-8 w-full py-3 rounded-xl text-sm font-semibold opacity-70 cursor-not-allowed ${
                  plan.popular
                    ? 'bg-gradient-to-r from-primary-purple to-secondary-blue text-white'
                    : 'bg-surface-container-high text-main-text'
                }`}
              >
                Buy {plan.name} (Razorpay in Phase 10)
              </button>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
