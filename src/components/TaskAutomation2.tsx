import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface AutomationCategory {
  id: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
  color: string;
  benefits: string[];
}

export const TaskAutomation: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('appointment');

  const automationCategories: AutomationCategory[] = [
    {
      id: 'appointment',
      icon: '📋',
      title: 'Appointment Management Excellence',
      description: 'Complete lifecycle management from scheduling to follow-up',
      color: '#9CAF88',
      features: [
        'Scheduling, rescheduling, cancellation with intelligent rebooking',
        'Multi-provider coordination across specialties and locations',
        'Family appointment clustering optimization',
        'Automated confirmation and reminder campaigns'
      ],
      benefits: ['40% reduction in no-shows', '60% faster scheduling', '95% patient satisfaction']
    },
    {
      id: 'queue',
      icon: '⚡',
      title: 'Dynamic Patient Queue Management',
      description: 'Real-time optimization of patient flow and resource utilization',
      color: '#8B5A2B',
      features: [
        'Real-time cancellation slot filling from waitlists',
        'Urgency-based priority scheduling with clinical protocols',
        'No-show prediction and proactive patient outreach',
        'Optimal resource utilization across providers'
      ],
      benefits: ['25% increase in utilization', '80% faster slot filling', '50% reduction in wait times']
    },
    {
      id: 'intake',
      icon: '💬',
      title: 'Conversational Patient Intake',
      description: 'Intelligent pre-visit data collection and preparation',
      color: '#D4B896',
      features: [
        'Pre-visit information collection with EHR integration',
        'Medical history updating with intelligent questionnaires',
        'Insurance verification and prior authorization initiation',
        'Symptom documentation with clinical coding'
      ],
      benefits: ['70% faster check-in', '90% data accuracy', '45% staff time savings']
    },
    {
      id: 'communication',
      icon: '📞',
      title: 'Live Communication Orchestration',
      description: 'Seamless omnichannel patient communication management',
      color: '#FFE8D6',
      features: [
        'Intelligent inbound call routing to appropriate departments',
        'Outbound campaign management for preventive care',
        'Emergency escalation with clinical staff notification',
        'Multi-channel communication with unified patient context'
      ],
      benefits: ['85% first-call resolution', '99.5% uptime', '50+ languages supported']
    }
  ];

  const activeData = automationCategories.find(cat => cat.id === activeCategory) || automationCategories[0];

  return (
    <section 
      id="task-automation-section" 
      className="py-20 bg-gradient-to-br from-[#D4B896] to-[#8B5A2B] relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-96 h-96 bg-[#9CAF88] rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-20 w-72 h-72 bg-[#FFE8D6] rounded-full blur-3xl"></div>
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
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Comprehensive Task Automation Excellence
          </h2>
          <p className="text-xl text-white/90 max-w-4xl mx-auto leading-relaxed">
            Complete Healthcare Workflow Coverage
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div 
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {automationCategories.map((category, index) => (
            <motion.button
              key={category.id}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-white text-[#8B5A2B] shadow-lg'
                  : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm'
              }`}
              onClick={() => setActiveCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <span className="mr-2 text-lg">{category.icon}</span>
              {category.title.split(' ')[0]} {category.title.split(' ')[1]}
            </motion.button>
          ))}
        </motion.div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left: Active Category Details */}
          <motion.div
            key={activeCategory}
            className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center mb-6">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mr-4"
                style={{ backgroundColor: activeData.color }}
              >
                {activeData.icon}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#8B5A2B]">{activeData.title}</h3>
                <p className="text-gray-600 mt-1">{activeData.description}</p>
              </div>
            </div>

            {/* Features */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-[#8B5A2B] mb-4">Key Features:</h4>
              <div className="space-y-4">
                {activeData.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div 
                      className="w-3 h-3 rounded-full mt-2 flex-shrink-0"
                      style={{ backgroundColor: activeData.color }}
                    ></div>
                    <span className="text-gray-700 leading-relaxed">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-[#8B5A2B] mb-4">Measurable Results:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {activeData.benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-4 text-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    <span 
                      className="text-sm font-semibold"
                      style={{ color: activeData.color }}
                    >
                      {benefit}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Additional Implementation Details */}
            <div>
              <h4 className="text-lg font-semibold text-[#8B5A2B] mb-4">Implementation Highlights:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center mb-2">
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3"
                      style={{ backgroundColor: activeData.color }}
                    >
                      AI
                    </div>
                    <span className="font-medium text-gray-800">Smart Integration</span>
                  </div>
                  <p className="text-sm text-gray-600">Seamless EHR connectivity with real-time data synchronization</p>
                </div>
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center mb-2">
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3"
                      style={{ backgroundColor: activeData.color }}
                    >
                      24
                    </div>
                    <span className="font-medium text-gray-800">Always Available</span>
                  </div>
                  <p className="text-sm text-gray-600">Round-the-clock automation with intelligent escalation protocols</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Process Flow */}
          <motion.div 
            className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-bold text-[#8B5A2B] mb-6 text-center">
              Automation Process Flow
            </h4>
            
            {/* Process Steps - Reduced to 3 key steps */}
            <div className="space-y-4 mb-8">
              {[
                { 
                  step: '1', 
                  title: 'Patient Interaction', 
                  desc: 'Initial contact through any channel',
                  color: '#9CAF88'
                },
                { 
                  step: '2', 
                  title: 'AI Processing', 
                  desc: 'Intelligent routing and task execution',
                  color: '#8B5A2B'
                },
                { 
                  step: '3', 
                  title: 'Completion', 
                  desc: 'Validated results delivered to patient',
                  color: '#D4B896'
                }
              ].map((process, index) => (
                <motion.div
                  key={process.step}
                  className="flex items-center space-x-4 p-4 bg-white/80 rounded-xl"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
                    style={{ backgroundColor: process.color }}
                  >
                    {process.step}
                  </div>
                  <div className="flex-1">
                    <h5 className="font-semibold text-[#8B5A2B]">{process.title}</h5>
                    <p className="text-sm text-gray-600 mt-1">{process.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Simplified Flow Visualization */}
            <div>
              <svg className="w-full h-24" viewBox="0 0 300 80">
                {/* Connecting Line */}
                <motion.path
                  d="M40,40 L260,40"
                  stroke="url(#simpleFlowGradient)"
                  strokeWidth="4"
                  strokeDasharray="8,4"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
                
                <defs>
                  <linearGradient id="simpleFlowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#9CAF88"/>
                    <stop offset="50%" stopColor="#8B5A2B"/>
                    <stop offset="100%" stopColor="#D4B896"/>
                  </linearGradient>
                </defs>
                
                {/* Flow Points */}
                {[
                  { x: 40, label: 'Input' },
                  { x: 150, label: 'Process' },
                  { x: 260, label: 'Output' }
                ].map((point, index) => (
                  <motion.g key={index}>
                    <motion.circle
                      cx={point.x}
                      cy="40"
                      r="12"
                      fill="#8B5A2B"
                      initial={{ scale: 0 }}
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ 
                        delay: index * 0.5,
                        duration: 1.5,
                        repeat: Infinity,
                        repeatDelay: 2
                      }}
                    />
                    <text
                      x={point.x}
                      y="25"
                      textAnchor="middle"
                      className="text-sm fill-gray-700 font-medium"
                    >
                      {point.label}
                    </text>
                  </motion.g>
                ))}
              </svg>
            </div>
          </motion.div>
        </div>

        {/* Bottom Statistics */}
        <motion.div 
          className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {[
            { metric: '2.5M+', label: 'Patient Interactions Automated', icon: '👥' },
            { metric: '99.2%', label: 'Accuracy Rate', icon: '🎯' },
            { metric: '24/7', label: 'Continuous Operation', icon: '⏰' },
            { metric: '85%', label: 'Staff Time Savings', icon: '⚡' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="bg-white/95 backdrop-blur-sm rounded-xl p-6 text-center shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-3xl font-bold text-[#8B5A2B] mb-2">{stat.metric}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};