import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TechCategory {
  id: string;
  icon: string;
  title: string;
  description: string;
  items: string[];
  metrics: string[];
}

export const TechnologyInfrastructure: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('ai');

  const techCategories: TechCategory[] = [
    {
      id: 'ai',
      icon: '/icons/ai.png',
      title: 'AI & Machine Learning Excellence',
      description: 'Advanced healthcare-specialized artificial intelligence',
      items: [
        'Advanced Natural Language Understanding specialized for healthcare',
        '99.2% medical terminology accuracy in real-time speech recognition',
        'Predictive analytics for appointment optimization and resource planning',
        'Continuous learning algorithms improving from interaction patterns',
        'Sentiment analysis for patient satisfaction and crisis detection'
      ],
      metrics: ['99.2% Accuracy', '200ms Response', '24/7 Learning']
    },
    {
      id: 'integration',
      icon: '/icons/marketing-viral.png',
      title: 'Universal Integration Hub',
      description: 'Seamless connectivity with all healthcare systems',
      items: [
        '200+ EHR Systems: Epic, Cerner, Allscripts, Athenahealth, NextGen, eClinicalWorks',
        'Insurance APIs: Real-time verification with Optum, Change Healthcare, Availity',
        'Telephony Systems: Asterisk, Avaya, Cisco, Microsoft Teams, Zoom compatibility',
        'Healthcare Standards: FHIR R4, HL7 v2, DICOM, X12 EDI compliance'
      ],
      metrics: ['200+ Systems', 'Real-time Sync', '99.9% Uptime']
    },
    {
      id: 'security',
      icon: '/icons/security.png',
      title: 'Security & Compliance Leadership',
      description: 'Healthcare-grade security and regulatory compliance',
      items: [
        'HIPAA, GDPR, PDPL, PIPEDA compliant infrastructure',
        'SOC 2 Type II certification with healthcare-specific controls',
        'End-to-end encryption with patient data isolation per hospital',
        'Comprehensive audit trails with real-time compliance monitoring'
      ],
      metrics: ['Zero Breaches', 'SOC 2 Type II', '256-bit Encryption']
    }
  ];

  const activeData = techCategories.find(cat => cat.id === activeCategory) || techCategories[0];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const featureVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };

  const pulseVariants = {
    pulse: {
      scale: [1, 1.05, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section
      id="technology-infrastructure-section"
      className="py-20 bg-gradient-to-br from-[#FFE8D6] to-[#D4B896] relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <motion.div
          className="absolute top-20 right-20 w-96 h-96 bg-[#8B5A2B] rounded-full blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            x: [0, -30, 0],
            y: [0, 40, 0]
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        ></motion.div>
        <motion.div
          className="absolute bottom-10 left-10 w-80 h-80 bg-[#9CAF88] rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 40, 0],
            y: [0, -20, 0]
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        ></motion.div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <motion.h2
            className="text-4xl lg:text-5xl font-bold text-[#8B5A2B] mb-6"
            variants={itemVariants}
          >
            Enterprise-Grade Technology Infrastructure
          </motion.h2>
          <motion.p
            className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            Healthcare-Specific Architecture
          </motion.p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
        >
          {techCategories.map((category) => (
            <motion.button
              key={category.id}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${activeCategory === category.id
                ? 'bg-[#8B5A2B] text-white shadow-lg'
                : 'bg-white/80 text-[#8B5A2B] hover:bg-white backdrop-blur-sm'
                }`}
              onClick={() => setActiveCategory(category.id)}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.4,
                    ease: "easeOut"
                  }
                }
              }}
              whileHover={{
                scale: 1.05,
                transition: { duration: 0.2 }
              }}
              whileTap={{ scale: 0.95 }}
            >
              {/* <span className="mr-2 text-lg">{category.icon}</span> */}
              {category.title}
            </motion.button>
          ))}
        </motion.div>

        {/* Main Content */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.2
              }
            }
          }}
        >
          {/* Active Category Details */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              className="lg:col-span-2 bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl h-full"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              whileHover={{
                scale: 1.01,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                transition: { duration: 0.3 }
              }}
            >
              <motion.div
                className="flex items-center mb-6"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="w-16 h-16 bg-gradient-to-br from-[#9CAF88] to-[#8B5A2B] rounded-full flex items-center justify-center text-2xl mr-4"
                  whileHover={{
                    rotate: 360,
                    transition: { duration: 0.6 }
                  }}
                  variants={pulseVariants}
                  animate="pulse"
                >
                  {/* {activeData.icon} */}
                  <img
                    src={activeData.icon}
                    alt="icon"
                    className="w-8 h-8 object-contain"
                  />
                </motion.div>
                <div>
                  <h3 className="text-2xl font-bold text-[#8B5A2B]">{activeData.title}</h3>
                  <p className="text-gray-600 mt-1">{activeData.description}</p>
                </div>
              </motion.div>

              {/* Features List */}
              <motion.div
                className="space-y-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                {activeData.items.map((item, index) => (
                  <motion.div
                    key={`${activeCategory}-${index}`}
                    className="flex items-start space-x-3 p-4 bg-gradient-to-r from-[#F9F6F4] to-[#FFE8D6] rounded-lg"
                    variants={featureVariants}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    transition={{ delay: index * 0.1 }}
                    whileHover={{
                      scale: 1.02,
                      backgroundColor: "#fff8f0",
                      transition: { duration: 0.2 }
                    }}
                  >
                    <motion.div
                      className="w-2 h-2 rounded-full bg-[#9CAF88] mt-2 flex-shrink-0"
                      variants={pulseVariants}
                      animate="pulse"
                    ></motion.div>
                    <span className="text-gray-700 leading-relaxed">{item}</span>
                  </motion.div>
                ))}
              </motion.div>

              {/* Metrics */}
              <motion.div
                className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                {activeData.metrics.map((metric, index) => (
                  <motion.div
                    key={`${activeCategory}-metric-${index}`}
                    className="bg-gradient-to-br from-[#9CAF88] to-[#8B5A2B] text-white rounded-lg p-4 text-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{
                      delay: index * 0.1,
                      duration: 0.3,
                      ease: "easeOut"
                    }}
                    whileHover={{
                      scale: 1.05,
                      transition: { duration: 0.2 }
                    }}
                  >
                    <div className="font-bold text-lg">{metric}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Infrastructure Stats */}
          <motion.div
            className="space-y-6 flex flex-col h-full"
            variants={cardVariants}
          >
            <motion.div
              className="bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-lg flex-1"
              whileHover={{
                scale: 1.02,
                boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.2)",
                transition: { duration: 0.3 }
              }}
            >
              <motion.h4
                className="text-lg font-bold text-[#8B5A2B] mb-4"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                Infrastructure Scale
              </motion.h4>
              <motion.div
                className="space-y-4"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.1
                    }
                  }
                }}
              >
                {[
                  { label: 'Global Data Centers', value: '25+', icon: '🌍' },
                  { label: 'Concurrent Users', value: '1M+', icon: '👥' },
                  { label: 'API Calls/Second', value: '10K+', icon: '⚡' },
                  { label: 'Uptime Guarantee', value: '99.9%', icon: '🎯' }
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="flex items-center justify-between p-3 bg-gradient-to-r from-[#F9F6F4] to-[#FFE8D6] rounded-lg"
                    variants={{
                      hidden: { opacity: 0, x: -20 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: {
                          duration: 0.4,
                          ease: "easeOut"
                        }
                      }
                    }}
                    whileHover={{
                      scale: 1.03,
                      backgroundColor: "#fff8f0",
                      transition: { duration: 0.2 }
                    }}
                  >
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-700">{stat.label}</span>
                    </div>
                    <motion.span
                      className="font-bold text-[#8B5A2B]"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        delay: index * 0.1 + 0.3,
                        duration: 0.4,
                        type: "spring",
                        bounce: 0.4
                      }}
                    >
                      {stat.value}
                    </motion.span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              className="bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-lg flex-1"
              whileHover={{
                scale: 1.02,
                boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.2)",
                transition: { duration: 0.3 }
              }}
            >
              <motion.h4
                className="text-lg font-bold text-[#8B5A2B] mb-4"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                Compliance Certifications
              </motion.h4>
              <motion.div
                className="grid grid-cols-2 gap-3"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.1
                    }
                  }
                }}
              >
                {[
                  { cert: 'HIPAA', status: 'Certified' },
                  { cert: 'GDPR', status: 'Compliant' },
                  { cert: 'SOC 2', status: 'Type II' },
                  { cert: 'ISO 27001', status: 'Certified' }
                ].map((compliance, index) => (
                  <motion.div
                    key={compliance.cert}
                    className="bg-green-50 border border-green-200 rounded-lg p-3 text-center"
                    variants={{
                      hidden: { opacity: 0, scale: 0.8 },
                      visible: {
                        opacity: 1,
                        scale: 1,
                        transition: {
                          duration: 0.4,
                          ease: "easeOut"
                        }
                      }
                    }}
                    whileHover={{
                      scale: 1.05,
                      borderColor: "#10b981",
                      backgroundColor: "#ecfdf5",
                      transition: { duration: 0.2 }
                    }}
                  >
                    <div className="font-semibold text-green-800 text-sm">{compliance.cert}</div>
                    <div className="text-xs text-green-600">{compliance.status}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Architecture Diagram */}
        <motion.div
          className="mt-16 bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-xl"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          whileHover={{
            scale: 1.01,
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
            transition: { duration: 0.3 }
          }}
        >
          <motion.h3
            className="text-2xl font-bold text-center text-[#8B5A2B] mb-8"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Healthcare Platform Architecture
          </motion.h3>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.2
                }
              }
            }}
          >
            {[
              {
                gradient: "from-[#9CAF88] to-[#8B5A2B]",
                icon: "/icons/charity.png",
                title: "Healthcare Systems",
                description: "EHRs, Insurance, Lab Systems"
              },
              {
                gradient: "from-[#8B5A2B] to-[#D4B896]",
                icon: "/icons/ai.png",
                title: "AI Orchestration",
                description: "Multi-Agent Processing Hub"
              },
              {
                gradient: "from-[#D4B896] to-[#FFE8D6]",
                icon: "/icons/patient.png",
                title: "Patient Channels",
                description: "Voice, Chat, SMS, Web"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="text-center"
                variants={{
                  hidden: { opacity: 0, y: 30, scale: 0.9 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: {
                      duration: 0.5,
                      ease: "easeOut"
                    }
                  }
                }}
              >
                <motion.div
                  className={`bg-gradient-to-br ${item.gradient} rounded-xl p-6 mb-4`}
                  whileHover={{
                    scale: 1.05,
                    rotate: [0, 1, -1, 0],
                    transition: { duration: 0.4 }
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="text-white text-4xl mb-2"
                    whileHover={{
                      scale: 1.2,
                      rotate: 360,
                      transition: { duration: 0.6 }
                    }}
                  >
                    {/* {item.icon} */}
                    <img
                      src={item.icon}
                      alt="icon"
                      className="w-8 h-8 object-contain mx-auto"
                    />

                  </motion.div>
                  <h4 className="text-white font-bold">{item.title}</h4>
                </motion.div>
                <motion.p
                  className="text-sm text-gray-600"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.5, duration: 0.4 }}
                >
                  {item.description}
                </motion.p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};