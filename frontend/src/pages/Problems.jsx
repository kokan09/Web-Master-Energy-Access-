import { motion } from 'framer-motion'
import { Zap, DollarSign, CloudRain, AlertTriangle, TrendingDown, Users, Heart } from 'lucide-react'

const Problems = () => {
  const problems = [
    {
      id: 1,
      title: 'Rural Electrification',
      description: 'Challenges in remote areas',
      detail: 'While India has achieved 99% electricity access, rural and remote areas still face challenges with reliable power supply and grid stability.',
      icon: Zap,
      color: 'from-red-500 to-orange-500',
      stats: ['99%', 'electricity access achieved', 'Rural areas: ongoing challenges']
    },
    {
      id: 2,
      title: 'Rising Energy Costs',
      description: 'Increasing electricity tariffs',
      detail: 'Rising energy costs impact low-income households and small businesses, making clean energy adoption challenging for many communities across India.',
      icon: DollarSign,
      color: 'from-yellow-500 to-orange-500',
      stats: ['₹5-8', 'per unit average tariff', 'Varies by state']
    },
    {
      id: 3,
      title: 'Air Pollution',
      description: 'Coal-based power generation',
      detail: 'India\'s reliance on coal for 50% of electricity generation contributes to severe air pollution and health issues, particularly in industrial regions.',
      icon: CloudRain,
      color: 'from-blue-500 to-cyan-500',
      stats: ['50%', 'electricity from coal', 'Major health concern']
    },
    {
      id: 4,
      title: 'Grid Stability',
      description: 'Managing renewable intermittency',
      detail: 'As renewable energy capacity grows, managing grid stability and energy storage becomes critical for reliable power distribution across India.',
      icon: AlertTriangle,
      color: 'from-purple-500 to-pink-500',
      stats: ['180 GW', 'renewable capacity', 'Intermittency challenges']
    }
  ]

  const impacts = [
    {
      icon: Users,
      title: 'Rural Development',
      description: 'Reliable electricity is essential for rural development, enabling education, healthcare, and economic opportunities in India\'s villages.'
    },
    {
      icon: Heart,
      title: 'Health & Pollution',
      description: 'Air pollution from coal power plants causes respiratory diseases and health issues affecting millions of Indians, particularly in urban areas.'
    },
    {
      icon: TrendingDown,
      title: 'Economic Impact',
      description: 'Grid instability and power shortages affect industrial productivity and economic growth, limiting India\'s development potential.'
    }
  ]

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative h-96 md:h-[500px] overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800"
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-6xl font-bold text-white mb-4"
            >
              India's Energy <span className="gradient-text">Challenges</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-300 max-w-2xl mx-auto"
            >
              Understanding the energy challenges facing India today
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
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">India's Energy Landscape</h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-4">
            While India has made remarkable progress in achieving universal electricity access through initiatives like Saubhagya Yojana, significant challenges remain. The country must balance rapid economic growth with environmental sustainability while ensuring affordable energy for all citizens.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            India's transition to clean energy is not just an environmental imperative—it's essential for sustainable development and improving the quality of life for over 1.4 billion people.
          </p>
        </motion.div>

        {/* Problems Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-800">Major Energy Challenges in India</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {problems.map((problem, index) => {
              const Icon = problem.icon
              return (
                <motion.div
                  key={problem.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100 overflow-hidden"
                >
                  <div className={`h-32 bg-gradient-to-br ${problem.color} flex items-center justify-center`}>
                    <Icon className="w-16 h-16 text-white" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{problem.title}</h3>
                    <p className="text-gray-600 mb-4">{problem.detail}</p>
                    <div className="space-y-2 pt-4 border-t">
                      {problem.stats.map((stat, i) => (
                        <p key={i} className="text-sm text-gray-500">{stat}</p>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Impact Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-800">Impact on India's Development</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {impacts.map((impact, index) => {
              const Icon = impact.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-blue-50 to-green-50 p-8 rounded-2xl border border-blue-100"
                >
                  <div className="bg-gradient-to-br from-energy-green to-energy-blue p-4 rounded-xl w-fit mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">{impact.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{impact.description}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Statistics Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-energy-green via-energy-blue to-energy-yellow p-12 rounded-2xl text-white text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-8">India's Energy Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <p className="text-5xl font-bold mb-2">50%</p>
              <p className="text-lg">Electricity from coal</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">180 GW</p>
              <p className="text-lg">Renewable capacity</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">500 GW</p>
              <p className="text-lg">2030 renewable target</p>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h2 className="text-3xl font-bold mb-6 text-gray-800">Ready to Learn About Solutions?</h2>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="/solutions"
            className="inline-block gradient-bg text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transition-shadow"
          >
            Explore Renewable Solutions
          </motion.a>
        </motion.div>
      </div>
    </div>
  )
}

export default Problems
