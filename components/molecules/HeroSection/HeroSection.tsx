import { banner } from "@/assets";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Play } from "lucide-react";
import Image from "next/image";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="min-h-screen relative flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Background Image using next/image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={banner} // Place this in your `public/` folder
          alt="Hero Background - Innovative digital solutions"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-none bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-500 bg-clip-text text-transparent"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 5,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            YOUR VISION
            <br />
            OUR INNOVATION
          </motion.h1>
        </motion.div>

        <motion.p
          className="text-xl md:text-2xl text-white mb-12 max-w-3xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          Transforming ambitious ideas into extraordinary digital experiences
          through innovative technology and creative excellence.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-6 duration-200 justify-center items-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <motion.button
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-12 py-4 text-lg rounded-lg group relative overflow-hidden transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="flex items-center">
              Start Your Project
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </motion.button>

          <motion.button
            className="flex items-center bg-emerald-500/30 space-x-3 text-white hover:text-emerald-200 transition-colors group border-2 border-white/50 hover:border-emerald-300 rounded-full pl-2 pr-5 py-1.5"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-12 h-12 rounded-full border-2 border-white/50 group-hover:border-emerald-300 flex items-center justify-center transition-colors">
              <Play size={16} className="text-white" />
            </div>
            <span>Watch Our Story</span>
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
      >
        <ChevronDown className="w-6 h-6 text-white/80" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
