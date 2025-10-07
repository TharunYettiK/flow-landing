import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Benefit {
  title: string;
  description: string;
  metrics: string[];
}

export const ValueCreation: React.FC = () => {
  const [activeAudience, setActiveAudience] = useState<'patients' | 'healthcare'>('patients');

  const patientBenefits: Benefit[] = [
    {
      title: 'Zero Wait Times',
      description: 'Immediate connection eliminating phone queue frustration',
      metrics: ['95% reduction in wait times', 'Instant access 24/7', '0 seconds average hold']
    },
    {
      title: 'Personalized Experience',
      description: 'Agents remember history, preferences, interactions',
      metrics: ['90%+ satisfaction scores', 'Complete context retention', 'Preference-based routing']
    },
    {
      title: 'Multilingual Support',
      description: 'Comfortable communication in preferred language',
      metrics: ['50+ languages', 'Cultural context awareness', 'Regional dialects supported']
    },
  ];

  const healthcareBenefits: Benefit[] = [
    {
      title: '15-25% Revenue Increase',
      description: 'Through optimized scheduling and reduced no-shows',
      metrics: ['25% average revenue boost', '3-6 month ROI', '2-3x platform investment return']
    },
    {
      title: '60-80% Call Handling Reduction',
      description: 'Staff freed from routine administrative tasks',
      metrics: ['80% fewer routine calls', '60% staff time savings', '50% faster patient intake']
    },
    {
      title: 'Operational Excellence',
      description: 'Dramatic improvements in efficiency metrics',
      metrics: ['40% decrease in no-shows', '35% better schedule utilization', '70% faster processes']
    }
  ];

  const activeBenefits = activeAudience === 'patients' ? patientBenefits : healthcareBenefits;

  return (
    <section
      id="value-creation-section"
      className="py-20 bg-gradient-to-br from-[#9CAF88] to-[#8B5A2B] relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-[#FFE8D6] rounded-full blur-3xl"></div>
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
            Transformative Value Creation
          </h2>
          <p className="text-xl text-white/90 max-w-4xl mx-auto leading-relaxed">
            Measurable impact for patients and healthcare organizations
          </p>
        </motion.div>

        {/* Audience Toggle */}
        <motion.div
          className="flex justify-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-2">
            <button
              className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 ${activeAudience === 'patients'
                  ? 'bg-white text-[#8B5A2B] shadow-lg'
                  : 'text-white hover:bg-white/10'
                }`}
              onClick={() => setActiveAudience('patients')}
            >
              For Patients: Exceptional Healthcare Access
            </button>
            <button
              className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 ml-2 ${activeAudience === 'healthcare'
                  ? 'bg-white text-[#8B5A2B] shadow-lg'
                  : 'text-white hover:bg-white/10'
                }`}
              onClick={() => setActiveAudience('healthcare')}
            >
              For Healthcare Systems: Operational Excellence
            </button>
          </div>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {activeBenefits.map((benefit, index) => (
            <motion.div
              key={`${activeAudience}-${benefit.title}`}
              className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, shadow: "0 25px 50px rgba(0,0,0,0.2)" }}
            >
              <h3 className="text-xl font-bold text-[#8B5A2B] mb-4">
                {benefit.title}
              </h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                {benefit.description}
              </p>

              <div className="space-y-3">
                <h4 className="font-semibold text-[#9CAF88] text-sm uppercase tracking-wide">
                  Measurable Results:
                </h4>
                {benefit.metrics.map((metric, metricIndex) => (
                  <motion.div
                    key={metricIndex}
                    className="flex items-center space-x-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 + metricIndex * 0.05 }}
                  >
                    <div className="w-2 h-2 bg-[#9CAF88] rounded-full flex-shrink-0"></div>
                    <span className="text-sm text-gray-600">{metric}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* ROI Calculator */}
        <motion.div
          className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 lg:p-12 shadow-2xl"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-[#8B5A2B] mb-4">
              Return on Investment Calculator
            </h3>
            <p className="text-gray-700">
              See the financial impact for your healthcare organization
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                metric: '90%',
                label: 'Task Automation Rate',
                description: 'Reduced administrative overhead',
                icon: '/icons/automation.png',
                color: '#9CAF88'
              },
              {
                metric: '3-6',
                label: 'Months to ROI',
                description: 'Fast return on investment',
                icon: '/icons/clock.png',
                color: '#8B5A2B'
              },
              {
                metric: '250%',
                label: 'Average ROI',
                description: '2.5x platform investment return',
                icon: '/icons/diagram.png',
                color: '#D4B896'
              },
              {
                metric: '40%',
                label: 'Staff Productivity Gain',
                description: 'Time freed for patient care',
                icon: '/icons/thunder.png',
                color: '#FFE8D6'
              }
            ].map((roi, index) => (
              <motion.div
                key={roi.label}
                className="text-center p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-200"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div
                  className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl"
                  style={{ backgroundColor: roi.color, color: 'white' }}
                >
                  {/* {roi.icon} */}
                  <img
                    src={roi.icon}
                    alt="icon"
                    className="w-8 h-8 object-contain"
                  />
                </div>
                <div className="text-3xl font-bold text-[#8B5A2B] mb-2">
                  {roi.metric}
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">
                  {roi.label}
                </h4>
                <p className="text-sm text-gray-600">
                  {roi.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <motion.button
              className="bg-gradient-to-r from-[#9CAF88] to-[#8B5A2B] text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg"
              whileHover={{ scale: 1.05, shadow: "0 20px 40px rgba(0,0,0,0.2)" }}
              whileTap={{ scale: 0.95 }}
            >
              Calculate Your ROI
            </motion.button>
            <p className="text-sm text-gray-600 mt-4">
              Get a personalized ROI estimate based on your organization size and patient volume
            </p>
          </div>
        </motion.div>

        {/* Success Stories Preview */}
        <motion.div
          className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {[
            {
              type: 'Large Health System',
              result: '25% Revenue Increase',
              timeframe: '6 months',
              quote: '"Transformed our patient access and staff productivity"'
            },
            {
              type: 'Specialty Clinic',
              result: '60% Call Reduction',
              timeframe: '3 months',
              quote: '"Staff can focus on patient care instead of phone calls"'
            },
            {
              type: 'Multi-Location Practice',
              result: '40% No-Show Reduction',
              timeframe: '4 months',
              quote: '"Scheduling optimization exceeded our expectations"'
            }
          ].map((story, index) => (
            <motion.div
              key={story.type}
              className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="text-[#9CAF88] font-semibold text-sm uppercase tracking-wide mb-2">
                {story.type}
              </div>
              <div className="text-2xl font-bold text-[#8B5A2B] mb-2">
                {story.result}
              </div>
              <div className="text-sm text-gray-600 mb-4">
                Achieved in {story.timeframe}
              </div>
              <div className="text-gray-700 italic">
                {story.quote}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};