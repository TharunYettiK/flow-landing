import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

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
            icon: '/icons/notepad.png',
            title: 'Appointment Management Excellence',
            description: 'Complete lifecycle management from scheduling to follow-up',
            color: '#9CAF88',
            features: [
                'Scheduling, rescheduling, cancellation with intelligent rebooking',
                'Multi-provider coordination across specialties and locations',
                'Automated confirmation and reminder campaigns'
            ],
            benefits: ['40% reduction in no-shows', '60% faster scheduling', '95% patient satisfaction']
        },
        {
            id: 'queue',
            icon: '/icons/thunder.png',
            title: 'Dynamic Patient Queue Management',
            description: 'Real-time optimization of patient flow and resource utilization',
            color: '#8B5A2B',
            features: [
                'Real-time cancellation slot filling from waitlists',
                'Urgency-based priority scheduling with clinical protocols',
                'Optimal resource utilization across providers'
            ],
            benefits: ['25% increase in utilization', '80% faster slot filling', '50% reduction in wait times']
        },
        {
            id: 'intake',
            icon: '/icons/chat.png',
            title: 'Conversational Patient Intake',
            description: 'Intelligent pre-visit data collection and preparation',
            color: '#9CAF88',
            features: [
                'Pre-visit information collection with EHR integration',
                'Medical history updating with intelligent questionnaires',
                'Insurance verification and prior authorization initiation',
            ],
            benefits: ['70% faster check-in', '90% data accuracy', '45% staff time savings']
        },
        {
            id: 'communication',
            icon: '/icons/phone-call.png',
            title: 'Live Communication Orchestration',
            description: 'Seamless omnichannel patient communication management',
            color: '#8B5A2B',
            features: [
                'Outbound campaign management for preventive care',
                'Emergency escalation with clinical staff notification',
                'Multi-channel communication with unified patient context'
            ],
            benefits: ['85% first-call resolution', '99.5% uptime', '50+ languages supported']
        }
    ];

    const activeData = automationCategories.find(cat => cat.id === activeCategory) || automationCategories[0];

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
            scale: [1, 1.1, 1],
            opacity: [1, 0.7, 1],
            transition: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
            }
        }
    };

    const flowVariants = {
        flow: {
            strokeDashoffset: [0, -12],
            transition: {
                duration: 2,
                repeat: Infinity,
                ease: "linear"
            }
        }
    };

    return (
        <section
            id="task-automation-section"
            className="py-20 bg-gradient-to-br from-[#D4B896] to-[#8B5A2B] relative overflow-hidden"
        >
            {/* Background Elements */}
            <div className="absolute inset-0 opacity-20">
                <motion.div
                    className="absolute top-20 left-10 w-96 h-96 bg-[#9CAF88] rounded-full blur-3xl"
                    animate={{
                        scale: [1, 1.2, 1],
                        x: [0, 50, 0],
                        y: [0, -30, 0]
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                ></motion.div>
                <motion.div
                    className="absolute bottom-10 right-20 w-72 h-72 bg-[#FFE8D6] rounded-full blur-3xl"
                    animate={{
                        scale: [1, 1.1, 1],
                        x: [0, -40, 0],
                        y: [0, 20, 0]
                    }}
                    transition={{
                        duration: 15,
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
                        className="text-4xl lg:text-5xl font-bold text-white mb-6"
                        variants={itemVariants}
                    >
                        Comprehensive Task Automation Excellence
                    </motion.h2>
                    <motion.p
                        className="text-xl text-white/90 max-w-4xl mx-auto leading-relaxed"
                        variants={itemVariants}
                    >
                        Complete Healthcare Workflow Coverage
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
                    {automationCategories.map((category, index) => (
                        <motion.button
                            key={category.id}
                            className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${activeCategory === category.id
                                ? 'bg-white text-[#8B5A2B] shadow-lg'
                                : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm'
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
                            {category.title.split(' ')[0]} {category.title.split(' ')[1]}
                        </motion.button>
                    ))}
                </motion.div>

                {/* Two Equal Height Cards */}
                <motion.div
                    className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8"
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
                    {/* Left Card: Category Details & Features */}
                    <motion.div
                        className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl flex flex-col min-h-[400px] lg:h-[550px]"
                        variants={cardVariants}
                        whileHover={{
                            scale: 1.02,
                            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                            transition: { duration: 0.3 }
                        }}
                    >
                        {/* Header Section - Fixed Height */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeCategory}
                                className="flex items-start mb-6 flex-shrink-0 min-h-[80px] lg:h-20"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <motion.div
                                    className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mr-4 flex-shrink-0"
                                    style={{ backgroundColor: activeData.color }}
                                    whileHover={{
                                        rotate: 360,
                                        transition: { duration: 0.6 }
                                    }}
                                >
                                    <img
                                        src={activeData.icon}
                                        alt="icon"
                                        className="w-8 h-8 object-contain"
                                    />
                                    {/* {activeData.icon} */}
                                </motion.div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-[#8B5A2B] leading-tight">{activeData.title}</h3>
                                    <p className="text-gray-600 text-sm mt-2">{activeData.description}</p>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Features Section - Flexible Height */}
                        <motion.div
                            className="flex-1 mb-6 overflow-hidden"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                        >
                            <h4 className="text-lg font-semibold text-[#8B5A2B] mb-4">Key Features:</h4>
                            <div className="space-y-3 max-h-60 lg:h-full lg:overflow-y-auto pr-2">
                                <AnimatePresence mode="wait">
                                    {activeData.features.map((feature, index) => (
                                        <motion.div
                                            key={`${activeCategory}-${index}`}
                                            className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg"
                                            variants={featureVariants}
                                            initial="hidden"
                                            animate="visible"
                                            exit="hidden"
                                            transition={{ delay: index * 0.1 }}
                                            whileHover={{
                                                backgroundColor: "#f8f9fa",
                                                scale: 1.02,
                                                transition: { duration: 0.2 }
                                            }}
                                        >
                                            <motion.div
                                                className="w-3 h-3 rounded-full mt-2 flex-shrink-0"
                                                style={{ backgroundColor: activeData.color }}
                                                variants={pulseVariants}
                                                animate="pulse"
                                            ></motion.div>
                                            <span className="text-gray-700 text-sm leading-relaxed flex-1">{feature}</span>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        </motion.div>

                        {/* Benefits Section - Fixed Height */}
                        <motion.div
                            className="flex-shrink-0 min-h-[120px] lg:h-24"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.5 }}
                        >
                            <h4 className="text-lg font-semibold text-[#8B5A2B] mb-3">Measurable Results:</h4>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 min-h-[80px] lg:h-16">
                                <AnimatePresence mode="wait">
                                    {activeData.benefits.map((benefit, index) => (
                                        <motion.div
                                            key={`${activeCategory}-benefit-${index}`}
                                            className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-2 text-center flex items-center justify-center min-h-[60px] lg:min-h-0"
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
                                            <span
                                                className="text-xs font-semibold leading-tight"
                                                style={{ color: activeData.color }}
                                            >
                                                {benefit}
                                            </span>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right Card: Process Steps */}
                    <motion.div
                        className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-2xl flex flex-col min-h-[400px] lg:h-[550px]"
                        variants={cardVariants}
                        whileHover={{
                            scale: 1.02,
                            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                            transition: { duration: 0.3 }
                        }}
                    >
                        {/* Header - Fixed Height */}
                        <motion.div
                            className="text-center mb-6 flex-shrink-0 min-h-[60px] lg:h-16"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <h4 className="text-xl font-bold text-[#8B5A2B] mb-2">
                                Automation Process Steps
                            </h4>
                            <p className="text-gray-600 text-sm">Real-time workflow orchestration</p>
                        </motion.div>

                        {/* Process Steps - Using full available space */}
                        <div className="flex-1 flex flex-col justify-between">
                            <motion.div
                                className="space-y-4"
                                initial="hidden"
                                animate="visible"
                                variants={{
                                    hidden: {},
                                    visible: {
                                        transition: {
                                            staggerChildren: 0.15
                                        }
                                    }
                                }}
                            >
                                {[
                                    {
                                        step: '1',
                                        title: 'Patient Interaction',
                                        desc: 'Multi-channel contact via phone, web, or mobile app',
                                        color: '#9CAF88'
                                    },
                                    {
                                        step: '2',
                                        title: 'Intelligent Analysis',
                                        desc: 'AI analyzes request and determines optimal workflow',
                                        color: '#8B5A2B'
                                    },
                                    {
                                        step: '3',
                                        title: 'Automated Processing',
                                        desc: 'Execute tasks following clinical protocols and rules',
                                        color: '#D4B896'
                                    },
                                    {
                                        step: '4',
                                        title: 'Quality Validation',
                                        desc: 'Real-time verification and compliance checking',
                                        color: '#8B5A2B'
                                    },
                                    {
                                        step: '5',
                                        title: 'Task Completion',
                                        desc: 'Confirm success, update systems, trigger follow-ups',
                                        color: '#9CAF88'
                                    }
                                ].map((process, index) => (
                                    <motion.div
                                        key={process.step}
                                        className="flex items-start space-x-3 p-3 bg-white/80 rounded-lg shadow-sm"
                                        variants={{
                                            hidden: { opacity: 0, x: -30 },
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
                                            scale: 1.02,
                                            backgroundColor: "rgba(255, 255, 255, 0.95)",
                                            transition: { duration: 0.2 }
                                        }}
                                    >
                                        <motion.div
                                            className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                                            style={{ backgroundColor: process.color }}
                                            variants={pulseVariants}
                                            animate="pulse"
                                        >
                                            {process.step}
                                        </motion.div>
                                        <div className="flex-1 min-w-0">
                                            <h5 className="font-semibold text-[#8B5A2B] text-sm leading-tight mb-1">{process.title}</h5>
                                            <p className="text-xs text-gray-600 leading-snug">{process.desc}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Visualization Card Below */}
                <motion.div
                    className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl mb-8"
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
                    <motion.div
                        className="text-center mb-6"
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h4 className="text-xl font-bold text-[#8B5A2B] mb-2">
                            Real-Time Process Flow Visualization
                        </h4>
                        <p className="text-gray-600 text-sm">Interactive workflow monitoring and optimization</p>
                    </motion.div>

                    {/* Flow Visualization */}
                    <div className="mb-6">
                        <svg className="w-full h-40" viewBox="0 0 800 160">
                            {/* Connecting Lines */}
                            <motion.path
                                d="M80,40 Q200,30 320,40 Q400,35 480,40 Q560,35 640,40 Q720,45 760,60 Q750,100 640,120 Q560,125 480,120 Q400,125 320,120 Q200,130 80,120 Q40,80 80,40"
                                stroke="url(#flowGradient)"
                                strokeWidth="3"
                                fill="none"
                                strokeDasharray="6,6"
                                variants={flowVariants}
                                animate="flow"
                            />

                            <defs>
                                <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#9CAF88" />
                                    <stop offset="25%" stopColor="#8B5A2B" />
                                    <stop offset="50%" stopColor="#D4B896" />
                                    <stop offset="75%" stopColor="#FFE8D6" />
                                    <stop offset="100%" stopColor="#9CAF88" />
                                </linearGradient>
                            </defs>

                            {/* Flow Indicators */}
                            {[
                                { x: 80, y: 40, label: 'Input', color: '#9CAF88' },
                                { x: 240, y: 35, label: 'Route', color: '#8B5A2B' },
                                { x: 400, y: 35, label: 'Process', color: '#D4B896' },
                                { x: 560, y: 35, label: 'Validate', color: '#FFE8D6' },
                                { x: 720, y: 50, label: 'Complete', color: '#9CAF88' },
                                { x: 560, y: 125, label: 'Monitor', color: '#8B5A2B' },
                                { x: 400, y: 125, label: 'Learn', color: '#D4B896' },
                                { x: 240, y: 130, label: 'Optimize', color: '#FFE8D6' },
                                { x: 80, y: 120, label: 'Feedback', color: '#9CAF88' }
                            ].map((point, index) => (
                                <motion.g key={index}>
                                    <motion.circle
                                        cx={point.x}
                                        cy={point.y}
                                        r="8"
                                        fill={point.color}
                                        initial={{ scale: 0, opacity: 0 }}
                                        animate={{
                                            scale: [0, 1.2, 1, 1.1, 1],   // merged sequences
                                            opacity: [0, 1, 0.8, 0.7, 1],
                                        }}
                                        transition={{
                                            duration: 2,                  // longer duration for full cycle
                                            delay: index * 0.3,           // staggered start
                                            repeat: Infinity,             // infinite loop
                                            ease: "easeInOut",
                                        }}
                                    />
                                    <motion.text
                                        x={point.x}
                                        y={point.y - 20}
                                        textAnchor="middle"
                                        className="text-xs fill-gray-700 font-semibold"
                                        initial={{ opacity: 0, y: 5 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{
                                            duration: 0.4,
                                            delay: index * 0.1 + 0.3
                                        }}
                                    >
                                        {point.label}
                                    </motion.text>
                                </motion.g>
                            ))}
                        </svg>
                    </div>

                    {/* Process Metrics */}
                    <motion.div
                        className="grid grid-cols-2 md:grid-cols-4 gap-4"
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
                        {[
                            { value: "2.5M+", label: "Patient Interactions Automated", gradient: "from-[#9CAF88]/10 to-[#9CAF88]/20" },
                            { value: "99.2%", label: "Accuracy Rate", gradient: "from-[#8B5A2B]/10 to-[#8B5A2B]/20" },
                            { value: "24/7", label: "Continuous Operation", gradient: "from-[#9CAF88]/10 to-[#9CAF88]/20" },
                            { value: "85%", label: "Staff Time Savings", gradient: "from-[#8B5A2B]/10 to-[#8B5A2B]/20" }
                        ].map((metric, index) => (
                            <motion.div
                                key={index}
                                className={`text-center p-4 bg-gradient-to-br ${metric.gradient} rounded-lg`}
                                variants={{
                                    hidden: { opacity: 0, y: 20, scale: 0.9 },
                                    visible: {
                                        opacity: 1,
                                        y: 0,
                                        scale: 1,
                                        transition: {
                                            duration: 0.4,
                                            ease: "easeOut"
                                        }
                                    }
                                }}
                                whileHover={{
                                    scale: 1.05,
                                    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
                                    transition: { duration: 0.2 }
                                }}
                            >
                                <motion.div
                                    className="text-2xl font-bold text-[#8B5A2B]"
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        delay: index * 0.1 + 0.5,
                                        duration: 0.5,
                                        type: "spring",
                                        bounce: 0.4
                                    }}
                                >
                                    {metric.value}
                                </motion.div>
                                <div className="text-sm text-gray-600">{metric.label}</div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};