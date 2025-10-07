import React from 'react';
import { motion } from 'framer-motion';

export const FinalCTA: React.FC = () => {
  const ctaOptions = [
    {
      icon: '/icons/training-program.png',
      title: 'Experience Full Platform Demo',
      description: 'Interactive walkthrough of all features and capabilities',
      buttonText: 'Launch Demo',
      color: '#9CAF88',
      highlighted: true
    },
    {
      icon: '/icons/thunder.png',
      title: 'Go Live Instantly',
      description: 'Start transforming your operations today',
      buttonText: 'Deploy Now',
      color: '#D4B896',
      highlighted: false
    },
    {
      icon: '/icons/money-pouch.png',
      title: 'Explore ROI Potential',
      description: 'Calculate your expected return on investment',
      buttonText: 'ROI Calculator',
      color: '#8B5A2B',
      highlighted: false
    },
    {
      icon: '/icons/handshake.png',
      title: 'Speak with Healthcare AI Expert',
      description: 'Personal consultation with our specialists',
      buttonText: 'Schedule Call',
      color: '#d89e77ff',
      highlighted: false
    }
  ];

  return (
    <section
      id="final-cta-section"
      className="py-20 bg-gradient-to-br from-[#FFE8D6] via-[#D4B896] to-[#8B5A2B] relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-[#F9F6F4] rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#9CAF88] rounded-full blur-3xl"></div>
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
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Ready to Orchestrate, Not Just Automate?
          </h2>
          <p className="text-xl lg:text-2xl text-white/90 max-w-4xl mx-auto leading-relaxed">
            Transform your healthcare organization with instant deployment and enterprise-grade orchestration.
          </p>
        </motion.div>

        {/* Immediate Action Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {ctaOptions.map((option, index) => (
            <motion.div
              key={option.title}
              className={`relative group ${option.highlighted
                ? 'transform lg:scale-110 lg:-translate-y-4'
                : ''
                }`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <motion.div
                className={`bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl text-center h-full flex flex-col ${option.highlighted
                  ? 'border-4 border-white shadow-2xl'
                  : 'border border-white/20'
                  }`}
                whileHover={{
                  y: -10,
                  shadow: "0 25px 50px rgba(0,0,0,0.3)",
                  scale: option.highlighted ? 1 : 1.02
                }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-5xl mb-4"><img
                  src={option.icon}
                  alt="icon"
                  className="w-14 h-14 object-contain mx-auto"
                /></div>
                <h3 className="text-xl font-bold text-[#8B5A2B] mb-3">
                  {option.title}
                </h3>
                <p className="text-gray-600 mb-6 flex-1 leading-relaxed">
                  {option.description}
                </p>

                <motion.button
                  className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${option.highlighted
                    ? 'bg-gradient-to-r from-[#9CAF88] to-[#8B5A2B] text-white shadow-lg'
                    : `text-white shadow-lg`
                    }`}
                  style={{
                    backgroundColor: option.highlighted ? undefined : option.color
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {option.buttonText}
                </motion.button>
              </motion.div>
            </motion.div>
          ))}
        </div>
        {/* Final Compelling CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="max-w-4xl mx-auto">
            {/* Contact Information */}
            <div className="text-white/80 space-y-2">
              <p className="text-lg">
                <strong>Ready in minutes</strong> | <strong>Enterprise secure</strong> | <strong>Global deployment</strong>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};