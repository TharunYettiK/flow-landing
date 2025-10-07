import React from 'react';
import { motion } from 'framer-motion';

export const HealthcareFooter: React.FC = () => {
  const footerSections = {
    platform: {
      title: 'Platform Solutions',
      links: [
        'Multi-Agent Networks',
        'Omnichannel Communication',
        'Workflow Automation',
        'Global Deployment',
        'Healthcare Integration'
      ]
    },
    resources: {
      title: 'Resources',
      links: [
        'Documentation & API',
        'Implementation Guides',
        'Video Tutorials',
        'Case Study Library',
        'Webinar Series'
      ]
    },
    company: {
      title: 'Company',
      links: [
        'About Us',
        'Leadership Team',
        'Healthcare Advisory Board',
        'Careers',
        'Press & Media'
      ]
    },
    support: {
      title: 'Support',
      links: [
        '24/7 Technical Support',
        'Implementation Services',
        'Training & Certification',
        'Community Forum',
        'Partner Program'
      ]
    },
    compliance: {
      title: 'Compliance & Security',
      links: [
        'HIPAA Compliance',
        'GDPR Compliance',
        'SOC 2 Certification',
        'Security Documentation',
        'Privacy Policy'
      ]
    }
  };

  const contactInfo = [
    {
      icon: '/icons/email.png',
      label: 'support@hitloop.com',
      type: 'email'
    },
    {
      icon: '/icons/phone-call.png',
      label: '+1 (555) HITLOOP',
      type: 'phone'
    },
    {
      icon: '/icons/global.png',
      label: 'Available in 25+ countries',
      type: 'global'
    },
    {
      icon: '/icons/call-center.png',
      label: 'Live support 24/7',
      type: 'chat'
    }
  ];

  const socialLinks = [
    { platform: 'LinkedIn', icon: '/icons/linkedin.png', url: '#' },
    { platform: 'Twitter', icon: '/icons/twitter.png', url: '#' },
    { platform: 'YouTube', icon: '/icons/youtube.png', url: '#' },
    { platform: 'GitHub', icon: '/icons/github.png', url: '#' }
  ];

  return (
    <footer
      id="footer-section"
      className="bg-[#8B5A2B] text-[#F9F6F4] relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-20 w-64 h-64 bg-[#F9F6F4] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#9CAF88] rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

          {/* Header Section */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-center mb-6">
              <div className="text-4xl font-bold mr-4">Flow</div>
              <div className="w-px h-8 bg-[#F9F6F4]/30 mx-4"></div>
              <div className="text-xl">Healthcare AI Orchestration</div>
            </div>
            <p className="text-xl text-[#F9F6F4]/80 max-w-3xl mx-auto leading-relaxed">
              Transforming healthcare communication worldwide through intelligent multi-agent orchestration
            </p>
          </motion.div>

          {/* Links Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-16">
            {Object.entries(footerSections).map(([key, section], index) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="text-lg font-bold mb-6 text-[#9CAF88]">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <motion.li
                      key={linkIndex}
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <a
                        href="#"
                        className="text-[#F9F6F4]/80 hover:text-[#F9F6F4] transition-colors duration-200 text-sm leading-relaxed"
                      >
                        {link}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Contact Information */}
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-6 text-[#9CAF88] text-center">
              Contact Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactInfo.map((contact, index) => (
                <motion.div
                  key={index}
                  className="bg-[#F9F6F4]/5 backdrop-blur-sm rounded-lg p-4 text-center border border-[#F9F6F4]/10"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{
                    backgroundColor: 'rgba(249, 246, 244, 0.1)',
                    scale: 1.02
                  }}
                  viewport={{ once: true }}
                >
                  <div className="text-2xl mb-2">
                    <img
                      src={contact.icon}
                      alt="icon"
                      className="w-8 h-8 object-contain mx-auto"
                    />

                  </div>
                  <div className="text-sm text-[#F9F6F4]/90 font-medium">
                    {contact.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            className="mb-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-[#F9F6F4]/5 backdrop-blur-sm rounded-2xl p-8 border border-[#F9F6F4]/10 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold mb-4 text-[#9CAF88]">
                Ready to Transform Your Healthcare Organization?
              </h3>
              <p className="text-[#F9F6F4]/80 mb-6 leading-relaxed">
                Join leading healthcare organizations already benefiting from AI-powered workflow orchestration.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  className="bg-[#9CAF88] text-[#8B5A2B] px-8 py-3 rounded-lg font-semibold hover:bg-[#8B9A77] transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Start Free Trial
                </motion.button>
                <motion.button
                  className="border border-[#F9F6F4]/30 text-[#F9F6F4] px-8 py-3 rounded-lg font-semibold hover:bg-[#F9F6F4]/10 transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Schedule Demo
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="flex justify-center space-x-6 mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.platform}
                href={social.url}
                className="w-12 h-12 bg-[#F9F6F4]/10 rounded-full flex items-center justify-center hover:text-[#8B5A2B] transition-all duration-300"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <span className="text-lg">
                  <img
                    src={social.icon}
                    alt="icon"
                    className="w-8 h-8 object-contain"
                  />
                </span>
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#F9F6F4]/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <motion.div
              className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="text-[#F9F6F4]/60 text-sm">
                © 2025 HITLOOP. All rights reserved.
              </div>

              <div className="flex space-x-6 text-sm">
                {[
                  'Terms of Service',
                  'Privacy Policy',
                  'Cookie Policy',
                  'Accessibility'
                ].map((link, index) => (
                  <motion.a
                    key={link}
                    href="#"
                    className="text-[#F9F6F4]/60 hover:text-[#F9F6F4] transition-colors duration-200"
                    whileHover={{ y: -1 }}
                  >
                    {link}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Compliance Badges */}
            <motion.div
              className="mt-8 flex flex-wrap justify-center items-center space-x-8 opacity-60"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 0.6, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              {[
                'SOC 2 Type II',
                'HIPAA Compliant',
                'GDPR Ready',
                'ISO 27001',
                '99.9% Uptime SLA'
              ].map((badge, index) => (
                <div key={index} className="text-sm mb-2">
                  {badge}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
};