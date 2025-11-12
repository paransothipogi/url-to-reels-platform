import { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, Zap, Video } from 'lucide-react';
import MagneticButton from './MagneticButton';
import AnimatedBackground from './AnimatedBackground';
import Scene3D from './Scene3D';

const UrlToReelsHero = () => {
  const [url, setUrl] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const { scrollYProgress } = useScroll();

  // Parallax effects
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const handleConvert = () => {
    if (url.trim()) {
      setIsProcessing(true);
      setTimeout(() => {
        console.log('Converting URL:', url);
        setIsProcessing(false);
      }, 2000);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.4, 0.25, 1],
      },
    },
  };

  return (
    <section className="relative min-h-screen bg-deep-indigo flex items-center justify-center overflow-hidden pt-20">
      <AnimatedBackground />

      {/* 3D Scene Background */}
      <div className="absolute inset-0 opacity-30">
        <Scene3D />
      </div>

      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
        style={{ y, opacity }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-left">
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-2 bg-electric-green/10 border border-electric-green/30 rounded-full mb-6"
            >
              <Sparkles className="w-4 h-4 text-electric-green" />
              <span className="text-electric-green text-sm font-semibold">
                AI-Powered Reel Generation
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl sm:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight"
            >
              Transform Any
              <motion.span
                className="block bg-gradient-to-r from-electric-green via-cosmic-pink to-electric-green bg-clip-text text-transparent"
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                style={{
                  backgroundSize: '200% 200%',
                }}
              >
                URL to Reels
              </motion.span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-xl text-gray-300 mb-8 max-w-xl"
            >
              Convert any website into stunning social media reels in seconds.
              AI-powered extraction, auto-editing, and instant publishing.
            </motion.p>

            {/* URL Input */}
            <motion.div variants={itemVariants} className="mb-8">
              <div className="relative">
                <motion.div
                  className="absolute -inset-1 rounded-2xl opacity-75 blur"
                  style={{
                    background: 'linear-gradient(90deg, #39FF14, #F7B6E4, #39FF14)',
                    backgroundSize: '200% 200%',
                  }}
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />

                <div className="relative bg-deep-indigo border-2 border-electric-green/30 rounded-2xl p-2">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="url"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      placeholder="https://example.com/your-content"
                      className="flex-1 px-6 py-4 bg-deep-indigo/50 text-white placeholder-gray-400 rounded-xl border border-electric-green/20 focus:border-electric-green focus:outline-none focus:ring-2 focus:ring-electric-green/50 transition-all text-lg"
                      onKeyPress={(e) => e.key === 'Enter' && handleConvert()}
                    />

                    <MagneticButton onClick={handleConvert} className="sm:w-auto w-full">
                      {isProcessing ? (
                        <span className="flex items-center gap-2">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          >
                            <Zap className="w-5 h-5" />
                          </motion.div>
                          Processing...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <Video className="w-5 h-5" />
                          Generate Reel
                        </span>
                      )}
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div variants={itemVariants} className="flex gap-8">
              {[
                { label: 'Reels Created', value: '1M+' },
                { label: 'Happy Users', value: '50K+' },
                { label: 'Avg Speed', value: '< 30s' },
              ].map((stat, index) => (
                <div key={index}>
                  <div className="text-3xl font-bold text-electric-green">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Content - 3D Visualization */}
          <motion.div
            variants={itemVariants}
            className="hidden lg:block h-[600px] relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-electric-green/20 to-cosmic-pink/20 rounded-3xl blur-3xl" />
            <div className="relative h-full rounded-3xl overflow-hidden border border-electric-green/30">
              <Scene3D />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default UrlToReelsHero;
