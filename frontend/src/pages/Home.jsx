import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Zap, AlertTriangle, BarChart3, Lightbulb, Heart } from 'lucide-react'
import Hero from '../components/Hero'

const Home = () => {
  const navigate = useNavigate()
  const previewCards = [
    {
      icon: AlertTriangle,
      title: 'India\'s Energy Challenges',
      description: 'Understand the energy challenges facing India today',
      link: '/problems',
      color: 'from-red-500 to-orange-500'
    },
    {
      icon: BarChart3,
      title: 'India\'s Energy Growth',
      description: 'Explore India\'s renewable energy statistics and trends',
      link: '/impact',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Lightbulb,
      title: 'Renewable Solutions',
      description: 'Discover renewable energy technologies in India',
      link: '/solutions',
      color: 'from-yellow-500 to-orange-500'
    }
  ]

  const features = [
    {
      title: 'Universal Energy Access',
      description: 'India has achieved 99% electricity access through Saubhagya Yojana, ensuring every household has access to reliable power.',
      icon: Zap
    },
    {
      title: 'Climate Action',
      description: 'India is committed to achieving 500 GW of renewable energy capacity by 2030, leading global climate action.',
      icon: Heart
    },
    {
      title: 'Economic Growth',
      description: 'Clean energy creates jobs, drives innovation, and builds a sustainable economy for India\'s future.',
      icon: BarChart3
    }
  ]

  return (
    <div className="min-h-screen">
      <Hero />

      {/* Introduction Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
              India's <span className="gradient-text">Clean Energy</span> Revolution
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              India is rapidly transforming its energy landscape. With over 180 GW of renewable energy capacity installed and ambitious targets for 2030, India is leading the global transition to clean, sustainable energy.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg border border-gray-100"
                >
                  <div className="bg-gradient-to-br from-energy-green to-energy-blue p-4 rounded-xl w-fit mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* India's Energy Vision */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
              India's Energy Vision 2030
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              India is committed to sustainable energy development and climate action
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-2xl shadow-lg border border-gray-100"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Current Status</h3>
                <ul className="space-y-4">
                  <li className="flex items-start space-x-3">
                    <span className="text-energy-green font-bold text-xl">•</span>
                    <span className="text-gray-700">99% electricity access achieved</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-energy-green font-bold text-xl">•</span>
                    <span className="text-gray-700">180 GW renewable energy capacity</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-energy-green font-bold text-xl">•</span>
                    <span className="text-gray-700">4th largest renewable energy producer</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-energy-green font-bold text-xl">•</span>
                    <span className="text-gray-700">Pradhan Mantri Ujjwala Yojana benefiting millions</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-6">2030 Targets</h3>
                <ul className="space-y-4">
                  <li className="flex items-start space-x-3">
                    <span className="text-energy-green font-bold text-xl">✓</span>
                    <span className="text-gray-700">500 GW renewable energy capacity</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-energy-green font-bold text-xl">✓</span>
                    <span className="text-gray-700">50% electricity from renewables</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-energy-green font-bold text-xl">✓</span>
                    <span className="text-gray-700">Universal clean cooking access</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-energy-green font-bold text-xl">✓</span>
                    <span className="text-gray-700">Net-zero emissions by 2070</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Preview Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
              Explore Our <span className="gradient-text">Platform</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Learn about India's energy challenges, discover renewable solutions, and find out how you can support clean energy
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {previewCards.map((card, index) => {
              const Icon = card.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100 overflow-hidden group"
                >
                  <div className={`h-40 bg-gradient-to-br ${card.color} flex items-center justify-center`}>
                    <Icon className="w-20 h-20 text-white group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">{card.title}</h3>
                    <p className="text-gray-600 mb-6">{card.description}</p>
                    <Link
                      to={card.link}
                      className="inline-flex items-center space-x-2 text-energy-green font-semibold hover:text-energy-blue transition-colors"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* India Statistics Banner */}
      <section className="py-16 bg-gradient-to-r from-energy-green via-energy-blue to-energy-yellow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-white text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <p className="text-4xl md:text-5xl font-bold mb-2">99%</p>
              <p className="text-lg">Electricity Access</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <p className="text-4xl md:text-5xl font-bold mb-2">180 GW</p>
              <p className="text-lg">Renewable Capacity</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <p className="text-4xl md:text-5xl font-bold mb-2">4th</p>
              <p className="text-lg">Largest Renewable Producer</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <p className="text-4xl md:text-5xl font-bold mb-2">500 GW</p>
              <p className="text-lg">2030 Target</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
              Ready to Support <span className="gradient-text">Clean Energy</span>?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Start your journey towards sustainable energy today. Explore our platform to learn about India's renewable energy ecosystem and take action.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/problems')}
                className="gradient-bg text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transition-shadow inline-flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Explore Challenges</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/take-action')}
                className="bg-white text-gray-800 px-8 py-4 rounded-full font-semibold border-2 border-gray-800 hover:shadow-lg transition-shadow inline-flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Take Action</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home
