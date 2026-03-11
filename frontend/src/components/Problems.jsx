import { motion } from 'framer-motion'
import { Zap, DollarSign, CloudRain, AlertTriangle } from 'lucide-react'
import { problems } from '../data/energyData'

const iconMap = {
  Zap,
  DollarSign,
  CloudRain,
  AlertTriangle
}

const Problems = () => {
  return (
    <section id="problems" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Global Energy <span className="gradient-text">Challenges</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Understanding the critical issues facing energy access worldwide
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {problems.map((problem, index) => {
            const Icon = iconMap[problem.icon]
            return (
              <motion.div
                key={problem.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100"
              >
                <div className="bg-gradient-to-br from-energy-green to-energy-blue p-3 rounded-xl w-fit mb-4">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">{problem.title}</h3>
                <p className="text-gray-600 mb-3">{problem.description}</p>
                <p className="text-sm text-gray-500">{problem.detail}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Problems
