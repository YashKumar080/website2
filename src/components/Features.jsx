import { motion } from 'framer-motion';
import { CalendarDays, TrendingUp, LayoutDashboard, Bell, Home, MessageSquare } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: CalendarDays,
      title: "Smart Calendar",
      desc: "See all your bookings at a glance. No more double bookings, ever."
    },
    {
      icon: TrendingUp,
      title: "Dynamic Pricing",
      desc: "Automatically adjust your rates based on demand, season, and local events."
    },
    {
      icon: LayoutDashboard,
      title: "Host Dashboard",
      desc: "Your revenue, occupancy, and guest reviews — all in one clean view."
    },
    {
      icon: Bell,
      title: "Instant Notifications",
      desc: "Get alerted the moment a booking comes in. Never miss a guest."
    },
    {
      icon: Home,
      title: "Multi-Property Support",
      desc: "Managing more than one property? TerraBook handles them all."
    },
    {
      icon: MessageSquare,
      title: "Guest Messaging",
      desc: "Send automated check-in instructions and follow-ups without lifting a finger."
    }
  ];

  return (
    <section id="features" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-teal font-bold tracking-wider text-sm uppercase mb-4">Features</p>
          <h2 className="text-4xl font-bold text-dark mb-6">
            Everything a Host Needs. <br className="hidden sm:block" />
            Nothing They Don't.
          </h2>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-teal/50 hover:shadow-xl hover:shadow-teal/5 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-teal/10 rounded-xl flex items-center justify-center text-teal mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-dark mb-3">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
