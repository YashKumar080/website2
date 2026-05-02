import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "Free",
      desc: "Perfect for new hosts",
      features: ["1 property", "Basic calendar", "Email support"],
      buttonText: "Get Started Free",
      buttonStyle: "border-2 border-gray-200 text-dark hover:border-teal hover:text-teal",
      popular: false
    },
    {
      name: "Pro",
      price: "₹999",
      period: "/month",
      desc: "For serious hosts",
      features: ["Up to 5 properties", "Dynamic pricing", "Priority support", "Analytics dashboard"],
      buttonText: "Start Free Trial",
      buttonStyle: "bg-teal text-white hover:bg-teal-hover shadow-lg shadow-teal/25",
      popular: true
    },
    {
      name: "Business",
      price: "₹2,499",
      period: "/month",
      desc: "For property managers",
      features: ["Unlimited properties", "AI pricing", "Dedicated account manager", "Custom integrations"],
      buttonText: "Contact Sales",
      buttonStyle: "border-2 border-gray-200 text-dark hover:border-teal hover:text-teal",
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-dark mb-4">Simple, Honest Pricing</h2>
          <p className="text-lg text-gray-500">Choose the plan that fits your hosting needs.</p>
        </div>

        {/* Grid */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`bg-white rounded-3xl p-8 relative ${
                plan.popular 
                  ? 'border-2 border-teal shadow-xl lg:-mt-8 lg:mb-8 z-10' 
                  : 'border border-gray-100 shadow-lg'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-teal text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Most Popular
                  </span>
                </div>
              )}

              <h3 className="text-2xl font-bold text-dark mb-2">{plan.name}</h3>
              <p className="text-gray-500 mb-6 h-6">{plan.desc}</p>
              
              <div className="mb-8">
                <span className="text-4xl font-bold text-dark">{plan.price}</span>
                {plan.period && <span className="text-gray-500">{plan.period}</span>}
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-gray-600">
                    <Check size={20} className="text-teal mr-3 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-xl font-bold transition-all duration-300 ${plan.buttonStyle}`}>
                {plan.buttonText}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
