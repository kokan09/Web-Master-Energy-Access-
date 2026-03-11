import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, MapPin, Zap, TrendingUp } from 'lucide-react'
import { solutions, nearbyInstallations } from '../data/energyData'
import { Sun, Wind, Droplets, Network, Battery } from 'lucide-react'

const iconMap = {
  Sun,
  Wind,
  Droplets,
  Network,
  Battery
}

const SolutionDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const solution = solutions.find(s => s.id === parseInt(id))

  if (!solution) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Solution Not Found</h1>
          <p className="text-gray-600 mb-8">The solution you're looking for doesn't exist.</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/')}
            className="bg-energy-green text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-shadow"
          >
            Back to Home
          </motion.button>
        </motion.div>
      </div>
    )
  }

  const Icon = iconMap[solution.icon]
  const relatedInstallations = nearbyInstallations.filter(inst => inst.type === solution.slug)

  return (
    <div className="min-h-screen bg-white pt-20">
      <motion.button
        whileHover={{ scale: 1.05, x: -5 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate('/')}
        className="fixed top-24 left-4 md:left-8 z-40 flex items-center space-x-2 bg-white shadow-lg px-4 py-2 rounded-full hover:shadow-xl transition-shadow"
      >
        <ArrowLeft className="w-5 h-5 text-energy-green" />
        <span className="font-semibold text-gray-800">Back</span>
      </motion.button>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative h-96 md:h-[500px] overflow-hidden"
      >
        <img
          src={solution.image}
          alt={solution.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center space-x-4 mb-4"
          >
            <div className="bg-energy-green p-3 rounded-xl">
              <Icon className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white">{solution.title}</h1>
          </motion.div>
          <p className="text-xl text-white/90 max-w-2xl">{solution.description}</p>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl"
          >
            <div className="flex items-center space-x-3 mb-3">
              <TrendingUp className="w-6 h-6 text-energy-blue" />
              <h3 className="font-semibold text-gray-800">Efficiency</h3>
            </div>
            <p className="text-2xl font-bold text-energy-blue">{solution.efficiency}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl"
          >
            <div className="flex items-center space-x-3 mb-3">
              <Zap className="w-6 h-6 text-energy-green" />
              <h3 className="font-semibold text-gray-800">Cost per Watt</h3>
            </div>
            <p className="text-2xl font-bold text-energy-green">{solution.costPerWatt}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-6 rounded-2xl"
          >
            <div className="flex items-center space-x-3 mb-3">
              <span className="text-2xl">⏱️</span>
              <h3 className="font-semibold text-gray-800">Lifespan</h3>
            </div>
            <p className="text-2xl font-bold text-energy-yellow">{solution.lifespan}</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4 text-gray-800">How It Works</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">{solution.howItWorks}</p>
            
            <h3 className="text-2xl font-bold mb-4 text-gray-800">Why It's Sustainable</h3>
            <p className="text-lg text-gray-600 leading-relaxed">{solution.whySustainable}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4 text-gray-800">Real-World Applications</h2>
            <div className="space-y-3">
              {solution.applications.map((app, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start space-x-3 bg-green-50 p-4 rounded-lg"
                >
                  <div className="w-2 h-2 bg-energy-green rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">{app}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-4 text-gray-800">Key Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {solution.benefits.map((benefit, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-energy-green/10 to-energy-blue/10 p-6 rounded-2xl border border-energy-green/20"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-energy-green to-energy-blue rounded-xl flex items-center justify-center mb-4">
                  <span className="text-white font-bold text-lg">{index + 1}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800">{benefit}</h3>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center space-x-3 mb-8">
            <MapPin className="w-8 h-8 text-energy-green" />
            <h2 className="text-3xl font-bold text-gray-800">Nearby Installations</h2>
          </div>

          {relatedInstallations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedInstallations.map((installation, index) => (
                <motion.div
                  key={installation.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-gray-100"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={installation.image}
                      alt={installation.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-3 right-3 bg-energy-green text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {installation.capacity}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{installation.name}</h3>
                    <div className="flex items-center space-x-2 text-gray-600 mb-3">
                      <MapPin className="w-4 h-4 text-energy-green" />
                      <span>{installation.location}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-energy-blue font-semibold">
                      <Zap className="w-4 h-4" />
                      <span>{installation.distance} away</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-gray-50 p-12 rounded-2xl text-center"
            >
              <p className="text-gray-600 text-lg">No nearby installations found for this solution type.</p>
            </motion.div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-energy-green via-energy-blue to-energy-yellow p-12 rounded-2xl text-white text-center"
        >
          <h3 className="text-3xl font-bold mb-4">Ready to Support Clean Energy?</h3>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Join the movement towards sustainable energy. Every action counts in building a cleaner future.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-energy-green px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-shadow"
          >
            Learn More About SDG 7
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}

export default SolutionDetails
