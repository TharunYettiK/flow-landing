import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface Language {
  name: string;
  code: string;
  flag: string;
  region: string;
  speakers: string;
}

export const LanguageIntelligence: React.FC = () => {
  const [displayedLanguages, setDisplayedLanguages] = useState<Language[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const languages: Language[] = [
    { name: 'English', code: 'EN', flag: '🇺🇸', region: 'Global', speakers: '1.5B+' },
    { name: 'Spanish', code: 'ES', flag: '🇪🇸', region: 'Americas, Europe', speakers: '500M+' },
    { name: 'Mandarin', code: 'ZH', flag: '🇨🇳', region: 'Asia-Pacific', speakers: '1B+' },
    { name: 'Arabic', code: 'AR', flag: '🇸🇦', region: 'MENA', speakers: '400M+' },
    { name: 'Hindi', code: 'HI', flag: '🇮🇳', region: 'South Asia', speakers: '600M+' },
    { name: 'French', code: 'FR', flag: '🇫🇷', region: 'Europe, Africa', speakers: '280M+' },
    { name: 'German', code: 'DE', flag: '🇩🇪', region: 'Central Europe', speakers: '100M+' },
    { name: 'Portuguese', code: 'PT', flag: '🇵🇹', region: 'Americas, Europe', speakers: '260M+' },
    { name: 'Russian', code: 'RU', flag: '🇷🇺', region: 'Eastern Europe', speakers: '250M+' },
    { name: 'Japanese', code: 'JA', flag: '🇯🇵', region: 'Asia-Pacific', speakers: '125M+' },
    { name: 'Korean', code: 'KO', flag: '🇰🇷', region: 'Asia-Pacific', speakers: '80M+' },
    { name: 'Italian', code: 'IT', flag: '🇮🇹', region: 'Europe', speakers: '65M+' },
    { name: 'Dutch', code: 'NL', flag: '🇳🇱', region: 'Western Europe', speakers: '25M+' },
    { name: 'Swedish', code: 'SV', flag: '🇸🇪', region: 'Nordic', speakers: '10M+' },
    { name: 'Norwegian', code: 'NO', flag: '🇳🇴', region: 'Nordic', speakers: '5M+' },
    { name: 'Bengali', code: 'BN', flag: '🇧🇩', region: 'South Asia', speakers: '300M+' },
    { name: 'Urdu', code: 'UR', flag: '🇵🇰', region: 'South Asia', speakers: '230M+' },
    { name: 'Tamil', code: 'TA', flag: '🇱🇰', region: 'South Asia', speakers: '75M+' },
    { name: 'Telugu', code: 'TE', flag: '🇮🇳', region: 'South Asia', speakers: '95M+' },
    { name: 'Thai', code: 'TH', flag: '🇹🇭', region: 'Southeast Asia', speakers: '70M+' },
    { name: 'Vietnamese', code: 'VI', flag: '🇻🇳', region: 'Southeast Asia', speakers: '95M+' },
    { name: 'Turkish', code: 'TR', flag: '🇹🇷', region: 'Western Asia', speakers: '80M+' },
    { name: 'Polish', code: 'PL', flag: '🇵🇱', region: 'Central Europe', speakers: '45M+' },
    { name: 'Hebrew', code: 'HE', flag: '🇮🇱', region: 'Middle East', speakers: '9M+' }
  ];

  const capabilities = [
    {
      icon: '🎯',
      title: 'Medical Terminology Accuracy',
      description: 'Specialized healthcare vocabulary in native languages',
      metric: '99.2% accuracy'
    },
    {
      icon: '🌍',
      title: 'Cultural Communication Adaptation',
      description: 'Regional healthcare etiquette and protocols',
      metric: '50+ cultural contexts'
    },
    {
      icon: '🔄',
      title: 'Real-time Translation',
      description: 'Context preservation across language switches',
      metric: '<200ms latency'
    },
    {
      icon: '🗣️',
      title: 'Dialect Recognition',
      description: 'Regional variations and appropriate responses',
      metric: '150+ dialects'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % languages.length);
      
      // Update displayed languages
      const start = currentIndex;
      const newDisplayed = [];
      for (let i = 0; i < 8; i++) {
        newDisplayed.push(languages[(start + i) % languages.length]);
      }
      setDisplayedLanguages(newDisplayed);
    }, 2000);

    return () => clearInterval(interval);
  }, [currentIndex, languages.length]);

  return (
    <section 
      id="language-intelligence-section" 
      className="py-20 bg-gradient-to-br from-[#F9F6F4] to-[#FFFEF5] relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-20 w-80 h-80 bg-[#9CAF88] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-64 h-64 bg-[#8B5A2B] rounded-full blur-3xl"></div>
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
            Global Language Intelligence & Cultural Adaptation
          </h2>
          <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed mb-8">
            50+ Languages with Healthcare Expertise
          </p>
          
          {/* Language Counter */}
          <motion.div 
            className="inline-flex items-center bg-gradient-to-r from-[#9CAF88] to-[#8B5A2B] text-white px-8 py-4 rounded-2xl shadow-lg"
            whileHover={{ scale: 1.05 }}
          >
            <img src="/icons/black-globe.png" alt="Global" className="w-8 h-8 mr-3" />
            <div className="text-left">
              <div className="text-2xl font-bold">50+</div>
              <div className="text-sm opacity-90">Fully Supported Languages</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Language Grid Display */}
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold text-center text-[#8B5A2B] mb-8">
              Real-time Language Support Showcase
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {displayedLanguages.slice(0, 8).map((lang, index) => (
                <motion.div
                  key={`${lang.code}-${currentIndex}`}
                  className="bg-gradient-to-br from-[#F9F6F4] to-[#FFE8D6] rounded-xl p-4 text-center border border-[#9CAF88]/20"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="text-3xl mb-2">{lang.flag}</div>
                  <h4 className="font-semibold text-[#8B5A2B] text-sm">{lang.name}</h4>
                  <p className="text-xs text-gray-600 mt-1">{lang.speakers} speakers</p>
                  <p className="text-xs text-[#9CAF88] font-medium">{lang.region}</p>
                </motion.div>
              ))}
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-600 mb-4">
                Languages automatically cycle every 2 seconds • Full list includes:
              </p>
              <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
                {languages.slice(0, 24).map((lang, index) => (
                  <motion.span
                    key={lang.code}
                    className="inline-block bg-[#9CAF88]/10 text-[#8B5A2B] px-3 py-1 rounded-full text-sm font-medium"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    {lang.flag} {lang.name}
                  </motion.span>
                ))}
                <span className="inline-block bg-gradient-to-r from-[#9CAF88] to-[#8B5A2B] text-white px-4 py-1 rounded-full text-sm font-bold">
                  +26 more languages
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Advanced Capabilities */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Capabilities List */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-[#8B5A2B] mb-8">
              Advanced Capabilities
            </h3>
            
            {capabilities.map((capability, index) => (
              <motion.div
                key={capability.title}
                className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-lg border-l-4 border-[#9CAF88]"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -5, shadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                viewport={{ once: true }}
              >
                <div className="flex items-start space-x-4">
                  {/* <div className="text-4xl">{capability.icon}</div> */}
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-[#8B5A2B] mb-2">
                      {capability.title}
                    </h4>
                    <p className="text-gray-700 mb-3 leading-relaxed">
                      {capability.description}
                    </p>
                    <div className="bg-gradient-to-r from-[#9CAF88] to-[#8B5A2B] text-white px-4 py-2 rounded-lg inline-block">
                      <span className="font-semibold">{capability.metric}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Interactive Language Demo */}
          <motion.div 
            className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-bold text-[#8B5A2B] mb-6 text-center">
              Medical Communication Examples
            </h4>
            
            {/* Example Conversations */}
            <div className="space-y-6">
              {[
                {
                  lang: 'Spanish',
                  flag: '🇪🇸',
                  original: '"Necesito una cita con cardiología urgente"',
                  response: '"Entiendo su urgencia. Verificaré su seguro y buscaré la próxima cita disponible con cardiología."',
                  context: 'Urgency detection + Insurance verification'
                },
                {
                  lang: 'Mandarin',
                  flag: '🇨🇳',
                  original: '"我需要取消明天的预约"',
                  response: '"好的，我会为您取消明天的预约，并从等待名单中通知其他患者。"',
                  context: 'Appointment management + Waitlist optimization'
                },
                {
                  lang: 'Arabic',
                  flag: '🇸🇦',
                  original: '"متى ستكون نتائج فحص الدم جاهزة؟"',
                  response: '"نتائج فحص الدم ستكون جاهزة في غضون 24-48 ساعة. سأرسل لك إشعاراً فور توفرها."',
                  context: 'Lab results + Patient notification'
                }
              ].map((example, index) => (
                <motion.div
                  key={example.lang}
                  className="border border-gray-200 rounded-xl p-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.3 }}
                >
                  <div className="flex items-center mb-3">
                    <span className="text-2xl mr-2">{example.flag}</span>
                    <span className="font-semibold text-[#8B5A2B]">{example.lang}</span>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="bg-blue-50 rounded-lg p-3">
                      <span className="font-medium text-blue-800">Patient:</span>
                      <p className="italic text-blue-700 mt-1">{example.original}</p>
                    </div>
                    
                    <div className="bg-green-50 rounded-lg p-3">
                      <span className="font-medium text-green-800">AI Agent:</span>
                      <p className="italic text-green-700 mt-1">{example.response}</p>
                    </div>
                    
                    <div className="bg-gray-50 rounded-lg p-2">
                      <span className="text-xs font-medium text-gray-600">
                        Context: {example.context}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Global Reach Stats */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-gradient-to-br from-[#9CAF88]/10 to-[#8B5A2B]/10 rounded-lg p-4">
                  <div className="text-2xl font-bold text-[#8B5A2B]">195</div>
                  <div className="text-sm text-gray-600">Countries Supported</div>
                </div>
                <div className="bg-gradient-to-br from-[#9CAF88]/10 to-[#8B5A2B]/10 rounded-lg p-4">
                  <div className="text-2xl font-bold text-[#8B5A2B]">4.5B+</div>
                  <div className="text-sm text-gray-600">People Covered</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

