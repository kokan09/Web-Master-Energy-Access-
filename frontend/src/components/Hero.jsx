import { motion } from 'framer-motion'
import { ArrowRight, Lightbulb } from 'lucide-react'
import EnergyGlobe from '../sections/EnergyGlobe'

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 to-slate-50">
      <div className="absolute inset-0 z-0">
        <EnergyGlobe />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-flex items-center space-x-2 bg-white shadow-md px-4 py-2 rounded-full mb-6"
          >
            <Lightbulb className="w-5 h-5 text-amber-500" />
            <span className="text-sm font-semibold text-gray-700">UN Sustainable Development Goal 7</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-gray-900">
            Affordable and Sustainable
            <br />
            <span className="text-teal-600">Energy for Everyone</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Promoting renewable energy and improving global energy access to ensure a sustainable future for all.
          </p>

          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            675 million people still lack electricity. Together, we can change that by supporting clean, affordable, and reliable energy solutions worldwide.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-teal-600 text-white px-8 py-4 rounded-lg font-semibold shadow-lg hover:shadow-xl hover:bg-teal-700 transition-all flex items-center justify-center space-x-2"
            >
              <span>Learn More</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold shadow-lg hover:shadow-xl border-2 border-gray-200 hover:border-teal-600 transition-all"
            >
              Explore Solutions
            </motion.button>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-gray-400"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
