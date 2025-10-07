import React from 'react';
import { motion } from 'framer-motion';

export const ProblemStatement: React.FC = () => {
  const problems = [
    {
      title: 'Staff Overload',
      description: 'A significant portion of clinical and administrative staff time is consumed by repetitive phone-based tasks',
      impact: '60% staff on routine calls'
    },
    {
      title: 'Patient Frustration',
      description: 'High call abandonment rates, especially during peak hours, lead to poor patient access and satisfaction',
      impact: '35% call abandonment rate'
    },
    {
      title: 'Inefficient Operations',
      description: 'Manual handling of routine inquiries drives up hidden operational costs and limits scalability',
      impact: '50% higher wait times'
    },
    {
      title: 'Burnout Crisis',
      description: 'The constant pressure of administrative overload is a leading contributor to staff turnover',
      impact: '40% staff turnover rate'
    }
  ];

  return (
    <section
      id="problem-statement-section"
      className="py-20 bg-[#FFE8D6] relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#8B5A2B] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-[#9CAF88] rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-[#8B5A2B] mb-6">
            The Healthcare Communication Crisis
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-xl lg:text-2xl text-gray-700 leading-relaxed mb-8">
              You don't have a communication problem. You have a{' '}
              <span className="text-[#8B5A2B] font-semibold">workflow orchestration problem.</span>
            </p>
          </div>
        </motion.div>

        {/* Interactive Problem Visualization */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {problems.map((problem, index) => (
            <motion.div
              key={problem.title}
              className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-white/20 flex flex-col"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              viewport={{ once: true }}
            >
              <div className="text-center">
                <div className="text-center flex-1" >
                  <h3 className="text-xl font-bold text-[#8B5A2B] mb-3">{problem.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {problem.description}
                  </p>
                </div>
                <div className="bg-gradient-to-r from-[#9CAF88] to-[#8B5A2B] text-white px-3 py-2 rounded-lg text-sm font-semibold mt-auto text-center">
                  {problem.impact}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Before/After Visualization */}
        <motion.div
          className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 lg:p-12 shadow-xl"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Before State */}
            <div className="text-center">
              <motion.h3
                className="text-2xl font-bold text-red-600 mb-6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
              >
                Before: Fragmented Chaos
              </motion.h3>

              <div className="relative">
                <svg className="w-full h-64" viewBox="0 0 300 200">
                  {/* Chaotic connections */}
                  <g className="opacity-60">
                    <motion.path
                      d="M50,50 Q100,30 150,60 Q200,90 250,50"
                      stroke="#ef4444"
                      strokeWidth="3"
                      fill="none"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      transition={{ duration: 1, delay: 0.5 }}
                      viewport={{ once: true }}
                    />
                    <motion.path
                      d="M50,100 Q80,150 120,120 Q180,80 250,150"
                      stroke="#ef4444"
                      strokeWidth="3"
                      fill="none"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      transition={{ duration: 1, delay: 0.7 }}
                      viewport={{ once: true }}
                    />
                    <motion.path
                      d="M100,170 Q150,100 200,180 Q220,160 250,170"
                      stroke="#ef4444"
                      strokeWidth="3"
                      fill="none"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      transition={{ duration: 1, delay: 0.9 }}
                      viewport={{ once: true }}
                    />
                  </g>

                  {/* Icons */}
                  <motion.circle cx="50" cy="50" r="15" fill="#fca5a5" initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }} />
                  <text x="50" y="55" textAnchor="middle" className="text-xs font-bold fill-white">📞</text>

                  <motion.circle cx="150" cy="100" r="15" fill="#fca5a5" initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.7 }} viewport={{ once: true }} />
                  <text x="150" y="105" textAnchor="middle" className="text-xs font-bold fill-white">💬</text>

                  <motion.circle cx="250" cy="80" r="15" fill="#fca5a5" initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.9 }} viewport={{ once: true }} />
                  <text x="250" y="85" textAnchor="middle" className="text-xs font-bold fill-white">🏥</text>

                  <motion.circle cx="120" cy="170" r="15" fill="#fca5a5" initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 1.1 }} viewport={{ once: true }} />
                  <text x="120" y="175" textAnchor="middle" className="text-xs font-bold fill-white">👨‍⚕️</text>
                </svg>

                <div className="mt-4 space-y-2 text-sm text-red-600">
                  <p>• Disconnected systems</p>
                  <p>• Manual handoffs</p>
                  <p>• Lost context</p>
                  <p>• Staff overwhelm</p>
                </div>
              </div>
            </div>

            {/* After State */}
            <div className="text-center">
              <motion.h3
                className="text-2xl font-bold text-[#9CAF88] mb-6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
              >
                After: Intelligent Orchestration
              </motion.h3>

              <div className="relative">
                <svg className="w-full h-64" viewBox="0 0 300 200">
                  {/* Central hub */}
                  <motion.circle
                    cx="150" cy="100" r="25"
                    fill="url(#centralGradient)"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: 0.5 }}
                    viewport={{ once: true }}
                  />

                  {/* Gradient definition */}
                  <defs>
                    <linearGradient id="centralGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#9CAF88" />
                      <stop offset="100%" stopColor="#8B5A2B" />
                    </linearGradient>
                  </defs>

                  <text x="150" y="105" textAnchor="middle" className="text-sm font-bold fill-white">🤖</text>

                  {/* Clean connections */}
                  <g className="opacity-80">
                    <motion.line
                      x1="150" y1="100" x2="50" y2="50"
                      stroke="#9CAF88"
                      strokeWidth="3"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      transition={{ duration: 0.8, delay: 0.7 }}
                      viewport={{ once: true }}
                    />
                    <motion.line
                      x1="150" y1="100" x2="250" y2="50"
                      stroke="#9CAF88"
                      strokeWidth="3"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      transition={{ duration: 0.8, delay: 0.9 }}
                      viewport={{ once: true }}
                    />
                    <motion.line
                      x1="150" y1="100" x2="50" y2="150"
                      stroke="#9CAF88"
                      strokeWidth="3"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      transition={{ duration: 0.8, delay: 1.1 }}
                      viewport={{ once: true }}
                    />
                    <motion.line
                      x1="150" y1="100" x2="250" y2="150"
                      stroke="#9CAF88"
                      strokeWidth="3"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      transition={{ duration: 0.8, delay: 1.3 }}
                      viewport={{ once: true }}
                    />
                  </g>

                  {/* Connected systems */}
                  <motion.circle cx="50" cy="50" r="12" fill="#a7c4a0" initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.7 }} viewport={{ once: true }} />
                  <text x="50" y="55" textAnchor="middle" className="text-xs font-bold fill-white">📞</text>

                  <motion.circle cx="250" cy="50" r="12" fill="#a7c4a0" initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.9 }} viewport={{ once: true }} />
                  <text x="250" y="55" textAnchor="middle" className="text-xs font-bold fill-white">💬</text>

                  <motion.circle cx="50" cy="150" r="12" fill="#a7c4a0" initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 1.1 }} viewport={{ once: true }} />
                  <text x="50" y="155" textAnchor="middle" className="text-xs font-bold fill-white">🏥</text>

                  <motion.circle cx="250" cy="150" r="12" fill="#a7c4a0" initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 1.3 }} viewport={{ once: true }} />
                  <text x="250" y="155" textAnchor="middle" className="text-xs font-bold fill-white">👨‍⚕️</text>
                </svg>

                <div className="mt-4 space-y-2 text-sm text-[#9CAF88]">
                  <p>• Unified orchestration</p>
                  <p>• Seamless handoffs</p>
                  <p>• Complete context</p>
                  <p>• Staff empowerment</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};