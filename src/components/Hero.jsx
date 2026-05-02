import { motion } from 'framer-motion';
import { Play, LayoutDashboard, Calendar, Users, Settings } from 'lucide-react';

export default function Hero() {
  return (
    <section className="bg-navy pt-20 pb-32 overflow-hidden relative">
      {/* Decorative gradient blur */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-teal/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-teal/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 border border-teal/30 bg-white/5 rounded-full px-4 py-1.5 mb-8">
              <span className="text-teal text-sm">✦</span>
              <span className="text-gray-300 text-sm font-medium">Now with AI pricing — <a href="#" className="text-teal hover:underline">Learn more</a></span>
            </div>

            {/* Heading */}
            <h1 className="text-5xl lg:text-[64px] leading-[1.1] font-bold text-white tracking-tight mb-6">
              The Smarter Way to <br className="hidden lg:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Manage Bookings.</span>
            </h1>

            {/* Subtext */}
            <p className="text-lg text-gray-400 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              TerraBook gives property hosts a beautiful dashboard, smart calendar, and automated pricing — all in one place.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4 mb-6">
              <button className="w-full sm:w-auto bg-teal hover:bg-teal-hover text-white px-8 py-3.5 rounded-full font-semibold transition-all shadow-lg hover:shadow-teal/25">
                Start for Free
              </button>
              <button className="w-full sm:w-auto flex items-center justify-center space-x-2 border border-gray-600 hover:border-white text-white px-8 py-3.5 rounded-full font-semibold transition-all hover:bg-white/5">
                <Play size={18} />
                <span>Watch Demo</span>
              </button>
            </div>

            {/* Tiny Text */}
            <p className="text-xs text-gray-500 font-medium tracking-wide">
              No credit card required &nbsp;•&nbsp; Free 14-day trial &nbsp;•&nbsp; Cancel anytime
            </p>
          </motion.div>

          {/* Right Content - Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[600px] flex items-center justify-center"
          >
            {/* Dashboard Mockup */}
            <div className="w-full max-w-[600px] aspect-[4/3] bg-[#1E293B] rounded-2xl border border-gray-700 shadow-2xl shadow-black/50 overflow-hidden flex flex-col transform perspective-1000 rotate-y-[-5deg] rotate-x-[5deg] hover:rotate-0 transition-transform duration-500">
              
              {/* Fake Browser/App Header */}
              <div className="h-10 bg-[#0F172A] border-b border-gray-700/50 flex items-center px-4 space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>

              {/* App Body */}
              <div className="flex flex-1 overflow-hidden">
                {/* Sidebar */}
                <div className="w-16 md:w-48 bg-[#0F172A]/50 border-r border-gray-700/50 p-3 md:p-4 flex flex-col space-y-4">
                  <div className="flex items-center space-x-3 text-teal mb-4">
                    <div className="w-8 h-8 rounded bg-teal/20 flex items-center justify-center shrink-0">
                      <LayoutDashboard size={18} />
                    </div>
                    <span className="hidden md:block font-bold text-sm text-white">TerraBook</span>
                  </div>
                  
                  {[
                    { icon: LayoutDashboard, active: true, text: "Dashboard" },
                    { icon: Calendar, active: false, text: "Calendar" },
                    { icon: Users, active: false, text: "Guests" },
                    { icon: Settings, active: false, text: "Settings" }
                  ].map((item, i) => (
                    <div key={i} className={`flex items-center space-x-3 p-2 rounded-lg cursor-pointer ${item.active ? 'bg-teal/10 text-teal' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
                      <item.icon size={18} className="shrink-0" />
                      <span className="hidden md:block text-sm font-medium">{item.text}</span>
                    </div>
                  ))}
                </div>

                {/* Main Content Area */}
                <div className="flex-1 p-4 md:p-6 bg-[#0F172A]/20 overflow-hidden">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-white font-semibold">Overview</h3>
                    <div className="h-8 w-24 bg-teal/20 rounded-full border border-teal/30"></div>
                  </div>

                  {/* Stat Cards */}
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {[
                      { label: "Bookings", value: "12", trend: "+2" },
                      { label: "Revenue", value: "₹45.2k", trend: "+15%" },
                      { label: "Occupancy", value: "94%", trend: "+5%" }
                    ].map((stat, i) => (
                      <div key={i} className="bg-white/5 border border-gray-700/50 rounded-xl p-3 md:p-4">
                        <p className="text-gray-400 text-xs mb-1">{stat.label}</p>
                        <div className="flex items-baseline justify-between">
                          <p className="text-white font-bold text-lg md:text-xl">{stat.value}</p>
                          <span className="text-teal text-xs font-medium">{stat.trend}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Calendar Grid Mockup */}
                  <div className="bg-white/5 border border-gray-700/50 rounded-xl p-4 flex-1">
                    <div className="h-4 w-32 bg-gray-700 rounded mb-4"></div>
                    <div className="grid grid-cols-7 gap-1.5 md:gap-2">
                      {Array.from({ length: 28 }).map((_, i) => {
                        // Randomize some colors for fake bookings
                        const isBooked = [3,4,5, 12,13, 20,21,22,23].includes(i);
                        return (
                          <div 
                            key={i} 
                            className={`aspect-square rounded md:rounded-md ${isBooked ? 'bg-teal/40 border border-teal/50' : 'bg-gray-800/50 border border-gray-700/30'}`}
                          />
                        )
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
