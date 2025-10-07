import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
  category: 'deployment' | 'integration' | 'capabilities' | 'security';
}

export const HealthcareFAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      category: 'deployment',
      question: 'How quickly can we deploy the platform?',
      answer: 'Deployment is virtually instant. Our plug-and-play architecture with pre-built connectors allows you to go live immediately—eliminating the typical 3–6 month implementation cycle. Most organizations are fully operational within 15 minutes of starting the setup process.'
    },
    {
      category: 'integration',
      question: 'Will this integrate with our existing EHR system?',
      answer: 'Absolutely. We support 200+ EHR systems including Epic, Cerner, Allscripts, Athenahealth, NextGen, and eClinicalWorks with pre-built connectors and real-time synchronization while maintaining data integrity. Our system automatically maps your existing data structure.'
    },
    {
      category: 'capabilities',
      question: 'Can AI agents handle complex medical scenarios?',
      answer: 'Our sophisticated multi-agent architecture resolves simple cases immediately while escalating complex scenarios to clinical staff with full conversation context—no patient repetition required. The AI understands medical terminology with 99.2% accuracy and follows clinical decision support protocols.'
    },
    {
      category: 'capabilities',
      question: 'What languages do you support?',
      answer: '50+ languages with healthcare-specific terminology and cultural context awareness, including real-time translation capabilities. We support major languages like Spanish, Mandarin, Arabic, Hindi, French, and many regional dialects with medical terminology accuracy.'
    },
    {
      category: 'security',
      question: 'How do you ensure patient data security?',
      answer: 'Complete HIPAA, GDPR, PDPL compliance with end-to-end encryption, SOC 2 Type II certification, and isolated data environments per hospital. We maintain comprehensive audit trails with real-time compliance monitoring and zero security breaches to date.'
    },
    {
      category: 'deployment',
      question: 'Do we need technical staff to manage the system?',
      answer: 'No technical expertise required. Our platform is designed for healthcare administrators to manage independently. We provide 24/7 support, automated maintenance, and optional training for your staff. The system is self-managing with automated updates and monitoring.'
    },
    {
      category: 'integration',
      question: 'How does billing and insurance verification work?',
      answer: 'Real-time insurance verification with major payers globally including Optum, Change Healthcare, and Availity. Automated prior authorization processing, eligibility checks, and seamless integration with your existing billing workflows. Claims processing accuracy improves by 40% on average.'
    },
    {
      category: 'capabilities',
      question: 'What happens during peak call volumes?',
      answer: 'Our system automatically scales to handle unlimited concurrent calls without degradation. During peak times, additional AI agents are instantly deployed to maintain response times under 200ms. No more busy signals or long hold times for patients.'
    }
  ];

  const categories = [
    { id: 'deployment', label: 'Deployment', icon: '🚀' },
    { id: 'integration', label: 'Integration', icon: '🔗' },
    { id: 'capabilities', label: 'Capabilities', icon: '🤖' },
    { id: 'security', label: 'Security', icon: '🛡️' }
  ];

  return (
    <section
      id="faq-section"
      className="py-20 bg-gradient-to-br from-[#FFFEF5] to-[#F9F6F4] relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#9CAF88] rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-20 w-80 h-80 bg-[#8B5A2B] rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-[#8B5A2B] mb-4">
            Comprehensive FAQ Section
          </h2>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {categories.map((category) => (
            <button
              key={category.id}
              className="flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm rounded-lg border border-[#9CAF88]/20 hover:bg-[#9CAF88]/10 transition-colors duration-200"
            >
              {/* <span className="mr-2">{category.icon}</span> */}
              <span className="text-sm font-medium text-[#8B5A2B]">{category.label}</span>
            </button>
          ))}
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <button
                className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-gray-50/50 transition-colors duration-200"
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              >
                <div className="flex items-start space-x-4 flex-1">
                  <div className="flex-shrink-0 w-2 h-2 bg-[#9CAF88] rounded-full mt-3"></div>
                  <h3 className="text-lg font-semibold text-[#8B5A2B] pr-4">
                    {faq.question}
                  </h3>
                </div>
                <motion.div
                  animate={{ rotate: activeIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="h-5 w-5 text-[#9CAF88]" />
                </motion.div>
              </button>

              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6">
                      <div className="ml-6 pl-4 border-l-2 border-[#9CAF88]/20">
                        <p className="text-gray-700 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Additional Support */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-[#9CAF88]/10 to-[#8B5A2B]/10 rounded-2xl p-8 border border-[#9CAF88]/20">
            <h3 className="text-xl font-bold text-[#8B5A2B] mb-4">
              Still Have Questions?
            </h3>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Our healthcare AI experts are available 24/7 to help you understand how Flow can transform your organization.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                className="bg-gradient-to-r from-[#9CAF88] to-[#8B5A2B] text-white px-6 py-3 rounded-lg font-medium"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Email Support
              </motion.button>
              <motion.button
                className="border border-[#8B5A2B] text-[#8B5A2B] px-6 py-3 rounded-lg font-medium hover:bg-[#8B5A2B] hover:text-white transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Schedule Call
              </motion.button>
              <motion.button
                className="border border-[#9CAF88] text-[#9CAF88] px-6 py-3 rounded-lg font-medium hover:bg-[#9CAF88] hover:text-white transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Live Chat
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {[
            { metric: '< 5 min', label: 'Average Response Time', icon: '/icons/thunder.png' },
            { metric: '99.9%', label: 'Customer Satisfaction', icon: '/icons/rating.png' },
            { metric: '24/7', label: 'Expert Support Available', icon: '/icons/clock.png' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="bg-white/80 backdrop-blur-sm rounded-xl p-6 text-center shadow-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="text-3xl mb-2">
                {/* {stat.icon} */}
                <img
                  src={stat.icon}
                  alt="icon"
                  className="w-8 h-8 object-contain mx-auto"
                />
              </div>
              <div className="text-2xl font-bold text-[#8B5A2B] mb-1">{stat.metric}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};