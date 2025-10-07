import React from 'react';
import { motion } from 'framer-motion';

export const TrustSocialProof: React.FC = () => {
  const trustFactors = [
    {
      icon: '🚀',
      title: 'Backed by Proven Technology',
      description: 'Built on enterprise-grade infrastructure, with 200+ pre-built connectors ready for real-world use',
      highlight: 'Enterprise-Ready'
    },
    {
      icon: '📊',
      title: 'Designed for Measurable Impact',
      description: 'Focused on reducing staff workload, improving patient access, and enhancing satisfaction from day one',
      highlight: 'Results-Driven'
    },
    {
      icon: '✅',
      title: 'Validated by Industry Standards',
      description: 'Fully compliant with HIPAA, GDPR, PDPL, and SOC 2 Type II to ensure security and trust',
      highlight: 'Certified & Compliant'
    },
    {
      icon: '🏥',
      title: 'Supported by Early Adopters',
      description: 'Initial pilots with healthcare providers are already demonstrating efficiency gains and smoother patient interactions',
      highlight: 'Proven Results'
    }
  ];

  const metrics = [
    { value: '200+', label: 'Healthcare Systems Integrated', icon: '/icons/health-care.png' },
    { value: '50+', label: 'Languages Supported', icon: '/icons/global.png' },
    { value: '99.9%', label: 'Uptime Guarantee', icon: '/icons/thunder.png' },
    { value: '24/7', label: 'Expert Support', icon: '/icons/handshake.png' },
    { value: 'SOC 2', label: 'Type II Certified', icon: '/icons/secure.png' },
    { value: '256-bit', label: 'Encryption Standard', icon: '/icons/lock.png' }
  ];

  const testimonials = [
    {
      quote: "The platform's approach to healthcare workflow orchestration represents a significant advancement in patient access technology.",
      author: "Healthcare Technology Review",
      role: "Industry Analysis",
      avatar: "👨‍⚕️"
    },
    {
      quote: "Finally, a solution that addresses the root cause of healthcare communication challenges rather than just symptoms.",
      author: "Dr. Sarah Chen",
      role: "Chief Medical Officer",
      avatar: "👩‍⚕️"
    },
    {
      quote: "The multi-agent architecture is exactly what healthcare organizations need to scale efficiently.",
      author: "Healthcare Innovation Summit",
      role: "Technology Conference",
      avatar: "🏆"
    }
  ];

  return (
    <section
      id="trust-social-proof-section"
      className="py-20 bg-gradient-to-br from-[#F9F6F4] to-[#FFE8D6] relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-80 h-80 bg-[#9CAF88] rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#8B5A2B] rounded-full blur-3xl"></div>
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
            Trust & Social Proof Excellence
          </h2>
          <div className="flex items-center justify-center mb-6">
            {/* <span className="text-3xl mr-2">🏆</span> */}
            <p className="text-xl text-gray-700 leading-relaxed">
              Building Trust Through Transparency
            </p>
          </div>
        </motion.div>

        {/* Trust Statement */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 lg:p-12 shadow-xl text-center">
            <h3 className="text-2xl lg:text-3xl font-bold text-[#8B5A2B] mb-6">
              As an emerging innovator in healthcare workflow orchestration, we understand the importance of credibility and measurable outcomes.
            </h3>
            <p className="text-lg text-gray-700 leading-relaxed max-w-4xl mx-auto">
              While we are newcomers, our platform is already making a significant impact through proven technology,
              industry-standard compliance, and early validation from healthcare providers.
            </p>
          </div>
        </motion.div>

        {/* Trust Factors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {trustFactors.map((factor, index) => (
            <motion.div
              key={factor.title}
              className="bg-white/90 backdrop-blur-sm rounded-xl p-8 shadow-lg border-l-4 border-[#9CAF88]"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5, shadow: "0 20px 40px rgba(0,0,0,0.1)" }}
              viewport={{ once: true }}
            >
              <div className="flex items-start space-x-4">
                {/* <div className="text-4xl">{factor.icon}</div> */}
                <div className="flex-1">
                  <div className="flex items-center mb-3">
                    <h4 className="text-xl font-bold text-[#8B5A2B] mr-3">
                      {factor.title}
                    </h4>
                    <span className="bg-gradient-to-r from-[#9CAF88] to-[#8B5A2B] text-white px-3 py-1 rounded-full text-xs font-semibold">
                      {factor.highlight}
                    </span>
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    {factor.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Metrics Dashboard */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold text-center text-[#8B5A2B] mb-8">
              Platform Capabilities & Standards
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {metrics.map((metric, index) => (
                <motion.div
                  key={metric.label}
                  className="text-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="bg-gradient-to-br from-[#F9F6F4] to-[#FFE8D6] rounded-xl p-6 mb-3">
                    <div className="mb-2">
                      <img src={metric.icon} alt="Icon" className="w-8 h-8 mx-auto" />
                    </div>

                    <div className="text-2xl font-bold text-[#8B5A2B] mb-1">
                      {metric.value}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 font-medium">
                    {metric.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-center text-[#8B5A2B] mb-8">
            Industry Recognition & Early Feedback
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-lg"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                {/* <div className="text-center mb-4">
                  <div className="text-4xl mb-2">{testimonial.avatar}</div>
                </div> */}

                <blockquote className="text-gray-700 italic text-center mb-4 leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>

                <div className="text-center">
                  <div className="font-semibold text-[#8B5A2B]">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-gray-600">
                    {testimonial.role}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Compliance & Security Badges */}
        <motion.div
          className="bg-gradient-to-r from-[#9CAF88]/10 to-[#8B5A2B]/10 rounded-2xl p-8 border border-[#9CAF88]/20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-bold text-center text-[#8B5A2B] mb-6">
            Security & Compliance Certifications
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'HIPAA', status: 'Compliant', color: '#10b981' },
              { name: 'GDPR', status: 'Certified', color: '#3b82f6' },
              { name: 'SOC 2', status: 'Type II', color: '#8b5cf6' },
              { name: 'ISO 27001', status: 'Certified', color: '#f59e0b' }
            ].map((cert, index) => (
              <motion.div
                key={cert.name}
                className="bg-white rounded-lg p-4 text-center shadow-md"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div
                  className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center text-white font-bold"
                  style={{ backgroundColor: cert.color }}
                >
                  ✓
                </div>
                <div className="font-semibold text-[#8B5A2B] mb-1">
                  {cert.name}
                </div>
                <div className="text-sm text-gray-600">
                  {cert.status}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-[#8B5A2B] mb-4">
              Ready to Join Healthcare Innovation Leaders?
            </h3>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Experience the future of healthcare workflow orchestration with a platform built on proven technology,
              industry standards, and a commitment to measurable results.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                className="bg-gradient-to-r from-[#9CAF88] to-[#8B5A2B] text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg"
                whileHover={{ scale: 1.05, shadow: "0 20px 40px rgba(0,0,0,0.2)" }}
                whileTap={{ scale: 0.95 }}
              >
                Start Your Pilot Program
              </motion.button>
              <motion.button
                className="border-2 border-[#8B5A2B] text-[#8B5A2B] px-8 py-4 rounded-xl font-semibold text-lg hover:bg-[#8B5A2B] hover:text-white transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Request Security Documentation
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};