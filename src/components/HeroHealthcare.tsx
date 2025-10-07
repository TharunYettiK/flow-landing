import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export const HeroHealthcare = () => {
  const orbsRef = useRef<HTMLDivElement>(null);
  const pathwayRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    // Simple CSS animations instead of GSAP
    if (orbsRef.current) {
      const orbs = orbsRef.current.querySelectorAll<HTMLElement>('.orb');

      orbs.forEach((orb, index) => {
        orb.style.animation = `float ${4 + index * 0.5}s ease-in-out infinite alternate`;
      });
    }
  }, []);

  return (
    <>
      <style>{`
        @keyframes float {
          0% { transform: translate(-50%, -50%) translateY(0px) rotate(0deg); }
          100% { transform: translate(-50%, -50%) translateY(-20px) rotate(360deg); }
        }
        
        @keyframes dash {
          0% { stroke-dasharray: 0, 1000; }
          50% { stroke-dasharray: 100, 0; }
          100% { stroke-dasharray: 0, 1000; }
        }
        
        .pathway-animate {
          animation: dash 3s ease-in-out infinite;
        }
      `}</style>

      <section
        id="hero-section"
        className="relative min-h-screen bg-gradient-to-br from-yellow-50 to-orange-50 overflow-hidden"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#9CAF88" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start min-h-[60vh] mb-12">

            {/* Left Content */}
            <motion.div
              className="text-left space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {/* Primary Headline and Subheadline Container */}
              <div className="space-y-6">
                <motion.h1
                  className="text-5xl lg:text-7xl font-bold text-[#8B5A2B] leading-tight"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  Go Beyond Bots{' '}
                  <span className="bg-gradient-to-r from-[#9CAF88] to-[#8B5A2B] bg-clip-text text-transparent">
                    Deploy Your Autonomous Healthcare Workforce
                  </span>
                </motion.h1>

                {/* Enhanced Subheadline */}
                <motion.p
                  className="text-xl lg:text-2xl text-gray-700 leading-relaxed"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  Stop plugging gaps with single-task AI. Orchestrate every administrative workflow across your entire health system with a{' '}
                  <span className="text-[#9CAF88] font-semibold">multi-agent AI network</span> that manages voice, chat, and telephony—
                  <span className="text-[#8B5A2B] font-semibold">24/7, in 50+ languages</span>
                </motion.p>
              </div>
            </motion.div>

            {/* Right Visual - 3D Animation */}
            <motion.div
              className="relative h-[500px] lg:h-[550px] flex items-start"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {/* Main Visual Container */}
              <div className="relative w-full h-full">

                {/* Central Hub */}
                <motion.div
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-gradient-to-br from-green-500 to-amber-800 rounded-full shadow-xl z-10"
                  animate={{
                    rotate: 360,
                    scale: [1, 1.1, 1]
                  }}
                  transition={{
                    rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                    scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                  }}
                >
                  <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center">
                    <span className="text-amber-800 text-lg font-bold">AI</span>
                  </div>
                </motion.div>

                {/* Floating Orbs */}
                <div ref={orbsRef} className="absolute inset-0">
                  {[
                    { x: '20%', y: '25%', color: '#FFE8D6', size: 'w-16 h-16', delay: 0 },
                    { x: '75%', y: '20%', color: '#F9F6F4', size: 'w-12 h-12', delay: 0.5 },
                    { x: '15%', y: '70%', color: '#9CAF88', size: 'w-14 h-14', delay: 1 },
                    { x: '80%', y: '75%', color: '#D4B896', size: 'w-10 h-10', delay: 1.5 },
                    { x: '60%', y: '45%', color: '#8B5A2B', size: 'w-8 h-8', delay: 2 },
                  ].map((orb, index) => (
                    <motion.div
                      key={index}
                      className={`orb absolute ${orb.size} rounded-full shadow-lg`}
                      style={{
                        backgroundColor: orb.color,
                        left: orb.x,
                        top: orb.y,
                        transform: 'translate(-50%, -50%)'
                      }}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 0.8, scale: 1 }}
                      transition={{ duration: 0.8, delay: orb.delay }}
                    />
                  ))}
                </div>

                {/* Connecting Pathways */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
                  <defs>
                    <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#9CAF88" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="#8B5A2B" stopOpacity="0.2" />
                    </linearGradient>
                  </defs>

                  <motion.path
                    ref={pathwayRef}
                    className="pathway-animate"
                    d="M80,100 Q200,50 320,80 Q350,200 280,300 Q200,350 120,280 Q50,200 80,100"
                    fill="none"
                    stroke="url(#pathGradient)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                  />

                  <motion.path
                    d="M150,150 Q200,100 250,150 Q300,200 250,250 Q200,300 150,250 Q100,200 150,150"
                    fill="none"
                    stroke="url(#pathGradient)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2.5, delay: 0.5, ease: "easeInOut" }}
                  />
                </svg>

                {/* Pulse Effects */}
                <motion.div
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-2 border-green-500 rounded-full"
                  animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />

                <motion.div
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-amber-800 rounded-full"
                  animate={{ scale: [1, 1.8, 1], opacity: [0.3, 0, 0.3] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                />
              </div>
            </motion.div>
          </div>

          {/* Interactive Capabilities Showcase - Full Width */}
          <motion.div
            className="space-y-8 mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: '/icons/chatbot.png', title: 'Multi-Agent Orchestration', desc: 'Collaborative AI team, not just bots' },
                { icon: '/icons/global.png', title: 'Omnichannel Native', desc: 'Voice + Web Chat + SMS unified' },
                { icon: '/icons/support.png', title: 'No-Code Builder', desc: 'Configure workflows in minutes' },
                { icon: '/icons/thunder.png', title: 'Instant Deployment', desc: 'Transform operations this week' }
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  className="bg-white/80 backdrop-blur-sm rounded-lg p-4 border border-green-500/20 hover:border-green-500/50 transition-all duration-300 hover:shadow-lg"
                  whileHover={{ scale: 1.02, y: -2 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                >
                  <div className="flex flex-col items-center text-center space-y-3">
                    {/* <span className="text-3xl">{item.icon}</span> */}
                    {/* <img src={item.icon} alt={item.title} className="w-6 h-6 object-contain" /> */}
                    <div>
                      <h3 className="font-semibold text-amber-800 text-base">{item.title}</h3>
                      <p className="text-sm text-gray-600 mt-2">{item.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Primary CTA - Full Width Centered */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <motion.button
              className="bg-[#9CAF88] text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.05, backgroundColor: '#8B9A77' }}
              whileTap={{ scale: 0.95 }}
            >
              Watch the Orchestrator in Action
            </motion.button>
          </motion.div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-16" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path
              d="M1200 120L0 16.48C0 16.48 187.64 120 600 120s600-103.52 600-103.52z"
              fill="#FFE8D6"
              opacity="0.6"
            />
          </svg>
        </div>
      </section>
    </>
  );
};