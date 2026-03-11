import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Sun, Wind, Droplets, Network, Battery, ArrowRight } from 'lucide-react'

const Solutions = () => {
  const navigate = useNavigate()

  const solutions = [
    {
      id: 1,
      title: 'Solar Energy',
      description: 'Harness the power of the sun with photovoltaic panels and solar thermal systems.',
      icon: Sun,
      benefits: ['Clean', 'Abundant', 'Scalable'],
      color: 'from-yellow-500 to-orange-500',
      stats: '15-22% efficiency'
    },
    {
      id: 2,
      title: 'Wind Energy',
      description: 'Generate electricity from wind turbines, one of the fastest-growing renewable sources.',
      icon: Wind,
      benefits: ['Efficient', 'Cost-effective', 'Sustainable'],
      color: 'from-blue-500 to-cyan-500',
      stats: '35-45% capacity factor'
    },
    {
      id: 3,
      title: 'Hydropower',
      description: 'Utilize flowing water to produce reliable, renewable electricity.',
      icon: Droplets,
      benefits: ['Reliable', 'Storage', 'Proven'],
      color: 'from-teal-500 to-green-500',
      stats: '85-90% efficiency'
    },
    {
      id: 4,
      title: 'Smart Grid Technology',
      description: 'Modernize energy infrastructure with intelligent distribution systems.',
      icon: Network,
      benefits: ['Efficient', 'Resilient', 'Flexible'],
      color: 'from-purple-500 to-pink-500',
      stats: '5-15% energy savings'
    },
    {
      id: 5,
      title: 'EV Charging Infrastructure',
      description: 'Support electric vehicle adoption with widespread charging networks.',
      icon: Battery,
      benefits: ['Clean Transport', 'Accessible', 'Future-ready'],
      color: 'from-green-500 to-emerald-500',
      stats: '85-95% efficiency'
    }
  ]

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative h-96 md:h-[500px] overflow-hidden bg-gradient-to-br from-green-900 to-blue-900"
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-6xl font-bold text-white mb-4"
            >
              Renewable Energy <span className="gradient-text">Solutions</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-200 max-w-2xl mx-auto"
            >
              Innovative technologies powering a sustainable future
            </motion.p>
          </div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">Transforming Energy</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Renewable energy technologies are rapidly advancing and becoming more affordable. These solutions offer clean, sustainable alternatives to fossil fuels while creating economic opportunities and improving quality of life.
          </p>
        </motion.div>

        {/* Solutions Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => {
              const Icon = solution.icon
              return (
                <motion.div
                  key={solution.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100 overflow-hidden group"
                >
                  <div className={`h-40 bg-gradient-to-br ${solution.color} flex items-center justify-center`}>
                    <Icon className="w-20 h-20 text-white group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">{solution.title}</h3>
                    <p className="text-gray-600 mb-4">{solution.description}</p>
                    
                    <div className="mb-4 pb-4 border-b">
                      <p className="text-sm font-semibold text-energy-green">{solution.stats}</p>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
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
                      onClick={() => navigate(`/solutions/${solution.id}`)}
                      className="w-full bg-gradient-to-r from-energy-green to-energy-blue text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow flex items-center justify-center space-x-2"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Comparison Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-800">Why Renewable Energy?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-red-50 p-8 rounded-2xl border border-red-100"
            >
              <h3 className="text-2xl font-bold text-red-700 mb-6">Fossil Fuels</h3>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <span className="text-red-500 font-bold">✗</span>
                  <span className="text-gray-700">Emit greenhouse gases</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-red-500 font-bold">✗</span>
                  <span className="text-gray-700">Finite resources</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-red-500 font-bold">✗</span>
                  <span className="text-gray-700">Cause air pollution</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-red-500 font-bold">✗</span>
                  <span className="text-gray-700">Expensive long-term</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-green-50 p-8 rounded-2xl border border-green-100"
            >
              <h3 className="text-2xl font-bold text-green-700 mb-6">Renewable Energy</h3>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <span className="text-green-500 font-bold">✓</span>
                  <span className="text-gray-700">Zero emissions</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-green-500 font-bold">✓</span>
                  <span className="text-gray-700">Infinite resources</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-green-500 font-bold">✓</span>
                  <span className="text-gray-700">Clean air quality</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-green-500 font-bold">✓</span>
                  <span className="text-gray-700">Cost-effective</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-energy-green via-energy-blue to-energy-yellow p-12 rounded-2xl text-white text-center"
        >
          <h2 className="text-3xl font-bold mb-6">Ready to Support Clean Energy?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Explore each solution in detail to understand how they work and their impact on our planet.
          </p>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="/take-action"
            className="inline-block bg-white text-energy-green px-8 py-4 rounded-full font-semibold hover:shadow-lg transition-shadow"
          >
            Take Action Now
          </motion.a>
        </motion.div>
      </div>
    </div>
  )
}

export default Solutions
