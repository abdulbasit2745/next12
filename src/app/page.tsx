// app/pricing/page.tsx
import Head from 'next/head';

const pricingPlans = [
  {
    name: "Basic",
    price: "$9",
    features: ["5 Projects", "10GB Storage", "Basic Support"],
    highlight: false,
  },
  {
    name: "Pro",
    price: "$29",
    features: ["Unlimited Projects", "100GB Storage", "Priority Support", "Advanced Analytics"],
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "$99",
    features: ["All Pro Features", "Unlimited Storage", "Dedicated Account Manager", "Custom Integrations"],
    highlight: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-blue-900 text-white flex flex-col items-center py-16 px-4">
      <Head>
        <title>Pricing Plans</title>
      </Head>

      <main className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-5xl font-extrabold text-white mb-6">
          Simple, Transparent Pricing
        </h1>
        <p className="text-xl text-blue-200">
          Choose the plan that best fits your needs and scale as you grow. No hidden fees, no surprises.
        </p>
      </main>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {pricingPlans.map((plan, index) => (
          <div
            key={index}
            className={`bg-white rounded-xl shadow-2xl p-8 flex flex-col text-gray-800 ${
              plan.highlight ? 'border-4 border-yellow-400 scale-105 relative' : 'border border-gray-200'
            } transition-all duration-300 hover:shadow-3xl`}
          >
            {plan.highlight && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-gray-900 text-sm font-bold px-4 py-1 rounded-full shadow-md animate-bounce-slow">
                Most Popular
              </div>
            )}
            <h2 className="text-3xl font-bold mb-4">{plan.name}</h2>
            <p className="text-5xl font-extrabold text-blue-600 mb-6">
              {plan.price}<span className="text-xl font-medium text-gray-500">/month</span>
            </p>
            <ul className="text-lg space-y-3 flex-grow mb-8">
              {plan.features.map((feature, fIndex) => (
                <li key={fIndex} className="flex items-center">
                  <svg className="h-6 w-6 text-green-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
            <button
              className={`mt-auto w-full py-3 rounded-lg font-bold text-lg shadow-md transition duration-300 ${
                plan.highlight
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-gray-100 text-blue-600 hover:bg-gray-200'
              }`}
            >
              Choose {plan.name}
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}