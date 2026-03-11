import { motion } from 'framer-motion'
import { Sun, Wind, Droplets, Network, Battery } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { solutions } from '../data/energyData'

const iconMap = {
  Sun,
  Wind,
  Droplets,
  Network,
  Battery
}

const Solutions = () => {
  const navigate = useNavigate()

  const handleLearnMore = (solutionId) => {
    navigate(`/solutions/${solutionId}`)
  }

  return (
    <section id="solutions" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Renewable Energy <span className="gradient-text">Solutions</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Innovative technologies powering a sustainable future
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => {
            const Icon = iconMap[solution.icon]
            return (
              <motion.div
                key={solution.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100 group"
              >
                <div className="bg-gradient-to-br from-energy-green to-energy-blue p-4 rounded-xl w-fit mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-800">{solution.title}</h3>
                <p className="text-gray-600 mb-4">{solution.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {solution.benefits.map((benefit, i) => (
                    <span
                      key={i}
                      className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {benefit}
                    </span>
                  ))}
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleLearnMore(solution.id)}
                  className="text-energy-blue font-semibold hover:underline cursor-pointer"
                >
                  Learn More →
                </motion.button>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Solutions
