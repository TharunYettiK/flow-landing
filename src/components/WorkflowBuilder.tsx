import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface WorkflowNode {
  id: string;
  type: 'start' | 'action' | 'decision' | 'end';
  title: string;
  description?: string;
  x: number;
  y: number;
}

export const WorkflowBuilder: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'visual' | 'natural' | 'geographic'>('visual');
  const [isAnimating, setIsAnimating] = useState(false);

  const workflowNodes: WorkflowNode[] = [
    { id: '1', type: 'start', title: 'Patient Call', x: 50, y: 100 },
    { id: '2', type: 'decision', title: 'Verify Insurance', x: 150, y: 100 },
    { id: '3', type: 'action', title: 'Check Referrals', x: 250, y: 100 },
    { id: '4', type: 'decision', title: 'Assess Urgency', x: 350, y: 100 },
    { id: '5', type: 'action', title: 'Book Appointment', x: 450, y: 100 },
    { id: '6', type: 'end', title: 'Send Instructions', x: 550, y: 100 }
  ];

  const geographicUses = [
    {
      country: 'USA',
      flag: '🇺🇸',
      features: ['Insurance navigation', 'Prior authorization', 'Revenue optimization'],
      impact: '25% revenue increase'
    },
    {
      country: 'UK',
      flag: '🇬🇧',
      features: ['NHS e-Referral Service integration', 'Clinical pathways'],
      impact: '40% faster referrals'
    },
    {
      country: 'UAE',
      flag: '🇦🇪',
      features: ['Emirates ID verification', 'Multilingual premium experience'],
      impact: '90% patient satisfaction'
    },
    {
      country: 'Global',
      flag: '/icons/black-globe.png',
      features: ['Configurable for any healthcare system worldwide'],
      impact: 'Universal adaptability'
    }
  ];

  const animateWorkflow = () => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 3000);
  };

  return (
    <section
      id="workflow-builder-section"
      className="py-20 bg-gradient-to-br from-[#FFFEF5] to-[#F9F6F4] relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-72 h-72 bg-[#9CAF88] rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#D4B896] rounded-full blur-3xl"></div>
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
            Universal Workflow Builder - No-Code Healthcare Automation
          </h2>
          <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            Build Any Workflow in Minutes
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          className="flex justify-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-2 shadow-lg">
            {[
              { id: 'visual', label: 'Visual Builder', icon: '🎨' },
              { id: 'natural', label: 'Natural Language', icon: '💬' },
              { id: 'geographic', label: 'Geographic Use Cases', icon: '🌍' }
            ].map((tab) => (
              <button
                key={tab.id}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${activeTab === tab.id
                  ? 'bg-gradient-to-r from-[#9CAF88] to-[#8B5A2B] text-white shadow-md'
                  : 'text-[#8B5A2B] hover:bg-gray-100'
                  }`}
                onClick={() => setActiveTab(tab.id as any)}
              >
                {/* <span className="mr-2">{tab.icon}</span> */}
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'visual' && (
            <motion.div
              key="visual"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 lg:p-12 shadow-xl"
            >
              <h3 className="text-2xl font-bold text-[#8B5A2B] mb-8 text-center">
                Visual Drag-and-Drop Interface
              </h3>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                {/* Workflow Canvas */}
                <div className="relative">
                  <div className="bg-gray-50 rounded-xl p-6 min-h-[400px] border-2 border-dashed border-gray-300">
                    <div className="relative overflow-x-auto">
                      <svg className="w-full min-w-[600px] h-64" viewBox="0 0 600 200">
                        {/* Workflow Path */}
                        <motion.path
                          d="M50,100 L150,100 L250,100 L350,100 L450,100 L550,100"
                          stroke="#9CAF88"
                          strokeWidth="3"
                          fill="none"
                          strokeDasharray="5,5"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: isAnimating ? 1 : 0.3 }}
                          transition={{ duration: 2, ease: "easeInOut" }}
                        />

                        {/* Workflow Nodes */}
                        {workflowNodes.map((node, index) => {
                          const colors = {
                            start: '#9CAF88',
                            action: '#8B5A2B',
                            decision: '#D4B896',
                            end: '#FFE8D6'
                          };

                          return (
                            <g key={node.id}>
                              <motion.circle
                                cx={node.x}
                                cy={node.y}
                                r="20"
                                fill={colors[node.type]}
                                stroke="#fff"
                                strokeWidth="3"
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{
                                  scale: 1,
                                  opacity: 1,
                                  y: isAnimating ? [0, -5, 0] : 0
                                }}
                                transition={{
                                  scale: { delay: index * 0.2, duration: 0.5 },
                                  opacity: { delay: index * 0.2, duration: 0.5 },
                                  y: {
                                    delay: isAnimating ? index * 0.3 : 0,
                                    duration: 0.5,
                                    repeat: isAnimating ? 2 : 0
                                  }
                                }}
                                className="cursor-pointer"
                                onClick={animateWorkflow}
                              />

                              <text
                                x={node.x}
                                y={node.y - 35}
                                textAnchor="middle"
                                className="text-xs font-medium fill-gray-700"
                              >
                                {node.title}
                              </text>

                              {/* Pulse effect during animation */}
                              {isAnimating && (
                                <motion.circle
                                  cx={node.x}
                                  cy={node.y}
                                  r="25"
                                  fill="none"
                                  stroke={colors[node.type]}
                                  strokeWidth="2"
                                  initial={{ scale: 1, opacity: 0.7 }}
                                  animate={{ scale: 2, opacity: 0 }}
                                  transition={{
                                    delay: index * 0.3,
                                    duration: 1,
                                    repeat: 2
                                  }}
                                />
                              )}
                            </g>
                          );
                        })}
                      </svg>
                    </div>

                    <div className="mt-6 flex justify-center">
                      <motion.button
                        className="bg-gradient-to-r from-[#9CAF88] to-[#8B5A2B] text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={animateWorkflow}
                      >
                        <img src="/icons/play-button.png" alt="Play Icon" className="w-5 h-5" />
                        <span>Simulate Workflow</span>
                      </motion.button>
                    </div>

                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-6">
                  {[
                    {
                      icon: '🏗️',
                      title: 'Pre-built healthcare components',
                      desc: 'scheduling, insurance, triage, referrals'
                    },
                    {
                      icon: '🌳',
                      title: 'Custom decision trees',
                      desc: 'with clinical logic'
                    },
                    {
                      icon: '🧪',
                      title: 'Real-time testing',
                      desc: 'with simulated patient interactions'
                    },
                    {
                      icon: '🔗',
                      title: '200+ EHR and insurance integration templates'
                    }
                  ].map((feature, index) => (
                    <motion.div
                      key={feature.title}
                      className="flex items-start space-x-4 p-4 bg-white/80 rounded-lg border border-gray-200"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      {/* <span className="text-2xl flex-shrink-0">{feature.icon}</span> */}
                      <div>
                        <h4 className="font-semibold text-[#8B5A2B]">{feature.title}</h4>
                        {feature.desc && (
                          <p className="text-sm text-gray-600 mt-1">{feature.desc}</p>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'natural' && (
            <motion.div
              key="natural"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 lg:p-12 shadow-xl"
            >
              <h3 className="text-2xl font-bold text-[#8B5A2B] mb-8 text-center">
                Natural Language Builder
              </h3>

              <div className="max-w-4xl mx-auto">
                {/* Input Example */}
                <div className="bg-gradient-to-r from-[#F9F6F4] to-[#FFE8D6] rounded-xl p-6 mb-8">
                  <h4 className="font-semibold text-[#8B5A2B] mb-4">Just type what you want:</h4>
                  <div className="bg-white rounded-lg p-4 border-l-4 border-[#9CAF88] font-mono text-sm">
                    "When cardiology patients call, verify insurance, check referrals, assess urgency, book with appropriate provider, send pre-visit instructions"
                  </div>
                </div>

                {/* Arrow */}
                <div className="text-center mb-8">
                  <motion.img
                    src="/icons/down-arrow.png"
                    alt="Down Arrow"
                    className="w-8 h-8 mx-auto" // adjust size
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>


                {/* Generated Workflow */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h4 className="font-semibold text-[#8B5A2B] mb-4">
                    → Instant workflow generation with 15+ decision nodes
                  </h4>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { step: '1', action: 'Patient ID', color: '#9CAF88' },
                      { step: '2', action: 'Insurance Check', color: '#8B5A2B' },
                      { step: '3', action: 'Referral Verify', color: '#D4B896' },
                      { step: '4', action: 'Urgency Score', color: '#f7b888ff' },
                      { step: '5', action: 'Provider Match', color: '#9CAF88' },
                      { step: '6', action: 'Schedule Slot', color: '#8B5A2B' },
                      { step: '7', action: 'Confirmation', color: '#D4B896' },
                      { step: '8', action: 'Instructions', color: '#eea975ff' }
                    ].map((node, index) => (
                      <motion.div
                        key={node.step}
                        className="bg-white rounded-lg p-3 text-center shadow-sm"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1, duration: 0.3 }}
                      >
                        <div
                          className="w-8 h-8 rounded-full mx-auto mb-2 flex items-center justify-center text-white text-sm font-bold"
                          style={{ backgroundColor: node.color }}
                        >
                          {node.step}
                        </div>
                        <p className="text-xs text-gray-600">{node.action}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'geographic' && (
            <motion.div
              key="geographic"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 lg:p-12 shadow-xl"
            >
              <h3 className="text-2xl font-bold text-[#8B5A2B] mb-8 text-center">
                Geographic Adaptability
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {geographicUses.map((use, index) => (
                  <motion.div
                    key={use.country}
                    className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-300 flex flex-col"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex items-center mb-4">
                      {use.flag.startsWith('/') ? (
                        <img src={use.flag} alt={`${use.country} Flag`} className="w-8 h-8 mr-3" />
                      ) : (
                        <span className="text-3xl mr-3">{use.flag}</span>
                      )}
                      <h4 className="text-xl font-bold text-[#8B5A2B]">{use.country}</h4>
                    </div>
                    <div className="space-y-3 mb-4">
                      {use.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-start space-x-2">
                          <span className="text-[#9CAF88] font-bold mt-1">•</span>
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-auto bg-gradient-to-r from-[#9CAF88] to-[#8B5A2B] text-white px-4 py-2 rounded-lg text-center">
                      <span className="font-semibold">{use.impact}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};