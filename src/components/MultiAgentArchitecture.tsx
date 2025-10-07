import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Agent {
  id: string;
  icon: string;
  title: string;
  description: string;
  capabilities: string[];
  color: string;
}

export const MultiAgentArchitecture: React.FC = () => {
  const [selectedAgent, setSelectedAgent] = useState<string>('triage');
  const [hoveredAgent, setHoveredAgent] = useState<string | null>(null);

  const agents: Agent[] = [
    {
      id: 'triage',
      icon: '/icons/assistant.png',
      title: 'Central Triage Agent',
      description: 'The intelligent "front door" for every patient interaction',
      capabilities: [
        'Symptom assessment with clinical decision support protocols',
        'Emergency routing with real-time urgency detection',
        'Multi-language medical terminology processing'
      ],
      color: '#FFE8D6'
    },
    {
      id: 'scheduling',
      icon: '/icons/calendar.png',
      title: 'Scheduling Orchestration Agent',
      description: 'Masters complex multi-patient, multi-provider coordination',
      capabilities: [
        'Dynamic appointment optimization across specialties',
        'Family appointment clustering for convenience',
        'Automated waitlist management with predictive slot filling'
      ],
      color: '#8B5A2B'
    },
    {
      id: 'billing',
      icon: '/icons/bill.png',
      title: 'Insurance & Billing Agent',
      description: 'Real-time financial navigation and verification',
      capabilities: [
        'Insurance verification with major payers globally',
        'Prior authorization automation with claim optimization',
        'Payment plan setup with financial assistance screening'
      ],
      color: '#FFE8D6'
    },
    {
      id: 'pharmacy',
      icon: '/icons/pill.png',
      title: 'Pharmacy Coordination Agent',
      description: 'Seamless medication management and refill automation',
      capabilities: [
        'Prescription refill processing with doctor approval workflows',
        'Drug interaction monitoring with clinical alerts',
        'Insurance formulary verification with alternatives'
      ],
      color: '#8B5A2B'
    },
    {
      id: 'clinical',
      icon: '/icons/microscope.png',
      title: 'Clinical Support Agent',
      description: 'Intelligent clinical message triage and coordination',
      capabilities: [
        'Lab result delivery with patient-friendly explanations',
        'Post-procedure follow-up with automated care plans',
        'Referral management with specialist coordination'
      ],
      color: '#FFE8D6'
    }
  ];

  const selectedAgentData = agents.find(agent => agent.id === selectedAgent) || agents[0];

  return (
    <section
      id="multi-agent-architecture-section"
      className="py-20 bg-gradient-to-br from-[#F9F6F4] to-[#D4B896] relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-20 w-64 h-64 bg-[#9CAF88] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-[#8B5A2B] rounded-full blur-3xl"></div>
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
            Revolutionary Multi-Agent Network Architecture
          </h2>
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl lg:text-3xl font-semibold text-[#9CAF88] mb-6">
              Isolated Hospital Networks
            </h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              Each healthcare facility receives a dedicated, secure agent ecosystem with intelligent inter-departmental routing and context-aware handoffs.
            </p>
          </div>
        </motion.div>

        {/* Department-Specific AI Specialists */}
        <div className="mb-16">
          <motion.h3
            className="text-2xl lg:text-3xl font-bold text-center text-[#8B5A2B] mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Department-Specific AI Specialists
          </motion.h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

            {/* Agent Cards */}
            <div className="space-y-3">
              {agents.map((agent, index) => (
                <motion.div
                  key={agent.id}
                  className={`bg-white/90 backdrop-blur-sm rounded-lg p-4 cursor-pointer transition-all duration-300 border-2 ${selectedAgent === agent.id
                    ? 'border-[#9CAF88] shadow-xl'
                    : 'border-transparent shadow-lg hover:shadow-xl'
                    }`}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedAgent(agent.id)}
                  onMouseEnter={() => setHoveredAgent(agent.id)}
                  onMouseLeave={() => setHoveredAgent(null)}
                  viewport={{ once: true }}
                >
                  <div className="flex items-start space-x-3">
                    <motion.div
                      className="text-3xl flex-shrink-0"
                      animate={{
                        scale: selectedAgent === agent.id || hoveredAgent === agent.id ? 1.2 : 1,
                        rotate: selectedAgent === agent.id ? 10 : 0
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <img src={agent.icon} alt="Agent Icon" className="w-8 h-8 object-contain" />
                    </motion.div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-lg font-bold text-[#8B5A2B] mb-1">{agent.title}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">{agent.description}</p>

                      {selectedAgent === agent.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="mt-3 space-y-1.5"
                        >
                          {agent.capabilities.map((capability, capIndex) => (
                            <motion.div
                              key={capIndex}
                              className="flex items-start space-x-2"
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: capIndex * 0.1 }}
                            >
                              <span className="text-[#9CAF88] font-bold text-xs mt-0.5">•</span>
                              <span className="text-xs text-gray-700 leading-relaxed">{capability}</span>
                            </motion.div>
                          ))}
                        </motion.div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Interactive Visualization */}
            <motion.div
              className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xl font-bold text-[#8B5A2B] mb-6 text-center">
                Agent Network Visualization
              </h4>

              <div className="relative h-80">
                <svg className="w-full h-full" viewBox="0 0 300 300">
                  {/* Central Hub */}
                  <motion.circle
                    cx="150" cy="150" r="25"
                    fill="url(#agentGradient)"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                  />

                  <defs>
                    <linearGradient id="agentGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#9CAF88" />
                      <stop offset="100%" stopColor="#8B5A2B" />
                    </linearGradient>
                  </defs>

                  <text x="150" y="155" textAnchor="middle" className="text-sm font-bold fill-white">HUB</text>

                  {/* Agent Nodes */}
                  {agents.map((agent, index) => {
                    const angle = (index * 72) * (Math.PI / 180);
                    const radius = 80;
                    const x = 150 + radius * Math.cos(angle - Math.PI / 2);
                    const y = 150 + radius * Math.sin(angle - Math.PI / 2);
                    const isSelected = selectedAgent === agent.id;

                    return (
                      <g key={agent.id}>
                        {/* Connection Line */}
                        <motion.line
                          x1="150" y1="150"
                          x2={x} y2={y}
                          stroke={isSelected ? '#9CAF88' : '#D4B896'}
                          strokeWidth={isSelected ? "4" : "2"}
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.8, delay: 0.7 + index * 0.1 }}
                        />

                        {/* Agent Node */}
                        <motion.circle
                          cx={x} cy={y} r={isSelected ? "20" : "15"}
                          fill={isSelected ? agent.color : '#E5E5E5'}
                          stroke={isSelected ? '#8B5A2B' : '#999'}
                          strokeWidth="2"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                          className="cursor-pointer"
                          onClick={() => setSelectedAgent(agent.id)}
                        />

                        <image
                          href={agent.icon}         // Path to your image
                          x={x - 10}                // Adjust so image is centered
                          y={y - 10}
                          width="20"
                          height="20"
                          className="cursor-pointer"
                          onClick={() => setSelectedAgent(agent.id)}
                        />
                        {/* Pulse Effect for Selected */}
                        {isSelected && (
                          <motion.circle
                            cx={x} cy={y} r="25"
                            fill="none"
                            stroke="#9CAF88"
                            strokeWidth="2"
                            opacity="0.5"
                            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          />
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600 mb-4">
                  Click on any agent to explore its capabilities
                </p>
                <motion.div
                  className="bg-gradient-to-r from-[#9CAF88] to-[#8B5A2B] text-white px-4 py-2 rounded-lg inline-block"
                  key={selectedAgent}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="ml-2 font-semibold">{selectedAgentData.title}</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};