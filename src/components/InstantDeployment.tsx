import React from 'react';
import { motion } from 'framer-motion';

export const InstantDeployment: React.FC = () => {
  const deploymentSteps = [
    {
      step: '1',
      title: 'Plug & Play Setup',
      description: 'Instant EHR connection, telephony integration, and security configuration',
      icon: '🔌',
      time: 'Instant'
    },
    {
      step: '2', 
      title: 'Auto-Configured Workflows',
      description: 'Multi-agent orchestration and language support activated immediately',
      icon: '⚙️',
      time: 'In Moments'
    },
    {
      step: '3',
      title: 'Ready-to-Use Access',
      description: 'Staff can begin using the system right away, with optional guided onboarding',
      icon: '✅',
      time: 'Within Seconds'
    }
  ];

  const integrationFeatures = [
    {
      title: 'Pre-built Connectors',
      description: '200+ healthcare systems—no custom coding required',
      icon: '🔗'
    },
    {
      title: 'Automated Data Mapping',
      description: 'Validation to ensure accuracy',
      icon: '🗺️'
    },
    {
      title: 'One-click Integration',
      description: 'Telephony and channel integration',
      icon: '☝️'
    },
    {
      title: 'Zero-downtime Deployment',
      description: 'Smooth traffic migration',
      icon: '🚀'
    }
  ];

  return (
    <section 
      id="instant-deployment-section" 
      className="py-20 bg-gradient-to-br from-[#8B5A2B] to-[#5A3A1B] relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-10 w-80 h-80 bg-[#F9F6F4] rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-20 w-96 h-96 bg-[#9CAF88] rounded-full blur-3xl"></div>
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
          <h2 className="text-4xl lg:text-5xl font-bold text-[#F9F6F4] mb-6">
            Instant Deployment, Zero Delays
          </h2>
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl lg:text-3xl font-semibold text-[#9CAF88] mb-6">
              From Decision to Live in Real Time
            </h3>
            <p className="text-xl text-[#F9F6F4]/90 leading-relaxed">
              Our streamlined implementation eliminates the typical 3–6 month deployment cycle
            </p>
          </div>
        </motion.div>

        {/* Deployment Timeline */}
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-[#F9F6F4]/95 backdrop-blur-sm rounded-2xl p-8 lg:p-12 shadow-2xl">
            <h3 className="text-2xl font-bold text-center text-[#8B5A2B] mb-8">
              Streamlined Implementation Process
            </h3>
            
            <div className="space-y-8">
              {deploymentSteps.map((step, index) => (
                <motion.div
                  key={step.step}
                  className="flex items-start space-x-6"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#9CAF88] to-[#8B5A2B] rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {step.step}
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-xl font-bold text-[#8B5A2B] flex items-center">
                        {step.title}
                      </h4>
                      <div className="bg-gradient-to-r from-[#9CAF88] to-[#8B5A2B] text-white px-4 py-1 rounded-full text-sm font-semibold">
                        {step.time}
                      </div>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Total Time */}
            <motion.div 
              className="mt-12 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-r from-[#9CAF88] to-[#8B5A2B] text-white inline-flex items-center px-8 py-4 rounded-2xl shadow-lg">
                <div>
                  <div className="text-2xl font-bold">Setup Completed Quickly</div>
                  <div className="text-sm opacity-90">From start to full operation</div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Integration Features */}
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          
          {/* Features List */}
          <div className="flex flex-col">
            <h3 className="text-3xl font-bold text-[#F9F6F4] mb-6">
              Seamless Integration Features
            </h3>
            
            <div className="space-y-3 flex-1">
              {integrationFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="bg-[#F9F6F4]/10 backdrop-blur-sm rounded-xl p-4 border border-[#F9F6F4]/20"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ backgroundColor: 'rgba(249, 246, 244, 0.15)' }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-start space-x-4">
                    {/* <div className="text-3xl">{feature.icon}</div> */}
                    <div>
                      <h4 className="text-lg font-bold text-[#F9F6F4] mb-1">
                        {feature.title}
                      </h4>
                      <p className="text-[#F9F6F4]/80 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Visual Representation */}
          <motion.div 
            className="bg-[#F9F6F4]/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl flex flex-col"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-bold text-[#8B5A2B] mb-6 text-center">
              Deployment Speed Comparison
            </h4>
            
            <div className="space-y-6 flex-1 flex flex-col justify-center">
              {/* Traditional Deployment */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-600">Traditional Deployment</span>
                  <span className="text-sm font-bold text-red-600">3-6 months</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <motion.div 
                    className="bg-red-500 h-3 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    transition={{ duration: 2, delay: 0.5 }}
                    viewport={{ once: true }}
                  />
                </div>
              </div>
              
              {/* Flow Deployment */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-[#8B5A2B]">Flow Platform</span>
                  <span className="text-sm font-bold text-[#9CAF88]">within minutes</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <motion.div 
                    className="bg-gradient-to-r from-[#9CAF88] to-[#8B5A2B] h-3 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: '2%' }}
                    transition={{ duration: 0.5, delay: 1 }}
                    viewport={{ once: true }}
                  />
                </div>
              </div>
            </div>

            {/* Speed Benefits */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              {[
                { metric: '99.7%', label: 'Time Reduction' },
                { metric: '0', label: 'Downtime' },
                { metric: '200+', label: 'Pre-built Connectors' },
                { metric: '24/7', label: 'Support Included' }
              ].map((benefit, index) => (
                <motion.div
                  key={benefit.label}
                  className="bg-gradient-to-br from-[#9CAF88]/10 to-[#8B5A2B]/10 rounded-lg p-4 text-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 1.5 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="text-xl font-bold text-[#8B5A2B]">{benefit.metric}</div>
                  <div className="text-xs text-gray-600">{benefit.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Call to Action */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-[#F9F6F4]/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-[#8B5A2B] mb-4">
              Ready to Deploy in Minutes?
            </h3>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Skip the months-long implementation cycle. Experience the power of instant healthcare AI orchestration.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                className="bg-gradient-to-r from-[#9CAF88] to-[#8B5A2B] text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg"
                whileHover={{ scale: 1.05, shadow: "0 20px 40px rgba(0,0,0,0.2)" }}
                whileTap={{ scale: 0.95 }}
              >
                Start Instant Deployment
              </motion.button>
              <motion.button
                className="border-2 border-[#8B5A2B] text-[#8B5A2B] px-8 py-4 rounded-xl font-semibold text-lg hover:bg-[#8B5A2B] hover:text-white transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Schedule Demo
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};


