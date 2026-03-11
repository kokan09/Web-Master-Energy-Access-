import { motion } from 'framer-motion'
import { Users, Lightbulb, Leaf, Sun, Zap, Heart, Globe, ArrowRight } from 'lucide-react'

const TakeAction = () => {
  const actions = [
    {
      icon: Lightbulb,
      title: 'Energy-Saving Habits',
      description: 'Simple daily actions to reduce electricity consumption',
      items: [
        'Switch to LED bulbs (₹50-200 per bulb)',
        'Use energy-efficient appliances',
        'Unplug devices when not in use',
        'Optimize heating and cooling',
        'Use natural light during the day'
      ],
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Sun,
      title: 'Install Solar Panels',
      description: 'Generate your own clean energy at home',
      items: [
        'Reduce electricity bills by 50-80%',
        'Increase home value',
        'Avail government subsidies',
        'Contribute to grid stability',
        'Inspire your community'
      ],
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Leaf,
      title: 'Support Green Initiatives',
      description: 'Advocate for renewable energy policies',
      items: [
        'Support PM-KUSUM scheme',
        'Join renewable energy companies',
        'Participate in environmental organizations',
        'Support community solar projects',
        'Educate others about clean energy'
      ],
      color: 'from-green-500 to-emerald-500'
    }
  ]

  const communityActions = [
    {
      icon: Users,
      title: 'Community Initiatives',
      description: 'Collective action for renewable energy adoption',
      details: 'Join or start community renewable energy projects. Organize awareness campaigns about Saubhagya Yojana and Pradhan Mantri Ujjwala Yojana, establish energy cooperatives, and work with local governments to implement clean energy policies.'
    },
    {
      icon: Heart,
      title: 'Support Rural Communities',
      description: 'Help those most affected by energy poverty',
      details: 'Support organizations providing energy access in rural India. Contribute to programs that bring solar power to remote villages and help communities transition to clean cooking fuels through Ujjwala Yojana.'
    },
    {
      icon: Globe,
      title: 'India\'s Climate Action',
      description: 'Push for India\'s renewable energy targets',
      details: 'Support India\'s commitment to 500 GW renewable capacity by 2030. Advocate for policies that prioritize clean energy, energy justice, and sustainable development across all states.'
    }
  ]

  const policyActions = [
    {
      title: 'Government Schemes',
      description: 'Support government initiatives like PM-KUSUM, Saubhagya Yojana, and Ujjwala Yojana that promote renewable energy and energy access.',
      impact: 'Can accelerate transition by 10+ years'
    },
    {
      title: 'Research & Innovation',
      description: 'Continued investment in renewable energy research leads to better technology and lower costs in India.',
      impact: 'Reduces costs by 50% every 5 years'
    },
    {
      title: 'State-Level Action',
      description: 'Work with state governments to implement renewable energy targets and create local green jobs.',
      impact: 'Enables universal clean energy by 2030'
    }
  ]

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative h-96 md:h-[500px] overflow-hidden bg-gradient-to-br from-green-900 via-blue-900 to-purple-900"
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-6xl font-bold text-white mb-4"
            >
              Support India's <span className="gradient-text">Clean Energy</span> Revolution
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-200 max-w-2xl mx-auto"
            >
              Every action counts. Here's how you can support renewable energy in India.
            </motion.p>
          </div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Individual Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-800">Individual Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {actions.map((action, index) => {
              const Icon = action.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100 overflow-hidden"
                >
                  <div className={`h-32 bg-gradient-to-br ${action.color} flex items-center justify-center`}>
                    <Icon className="w-16 h-16 text-white" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">{action.title}</h3>
                    <p className="text-gray-600 mb-6">{action.description}</p>
                    <ul className="space-y-2">
                      {action.items.map((item, i) => (
                        <li key={i} className="flex items-start space-x-2">
                          <span className="text-energy-green font-bold mt-1">•</span>
                          <span className="text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Community Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-800">Community & Advocacy</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {communityActions.map((action, index) => {
              const Icon = action.icon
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
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{action.title}</h3>
                  <p className="text-gray-600 font-semibold mb-3">{action.description}</p>
                  <p className="text-gray-700 leading-relaxed">{action.details}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Policy & Innovation */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-800">Policy & Innovation</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {policyActions.map((action, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100"
              >
                <h3 className="text-2xl font-bold text-gray-800 mb-3">{action.title}</h3>
                <p className="text-gray-600 mb-6">{action.description}</p>
                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                  <p className="text-sm font-semibold text-energy-green">Impact:</p>
                  <p className="text-gray-700">{action.impact}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-gray-800">Start Your Journey Today</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/solutions"
              className="bg-gradient-to-r from-energy-green to-energy-blue text-white p-8 rounded-2xl text-center font-semibold hover:shadow-lg transition-shadow flex flex-col items-center space-y-3"
            >
              <Zap className="w-12 h-12" />
              <span>Explore Solutions</span>
              <ArrowRight className="w-5 h-5" />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/impact"
              className="bg-gradient-to-r from-energy-blue to-energy-yellow text-white p-8 rounded-2xl text-center font-semibold hover:shadow-lg transition-shadow flex flex-col items-center space-y-3"
            >
              <Globe className="w-12 h-12" />
              <span>View Energy Data</span>
              <ArrowRight className="w-5 h-5" />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://sdgs.un.org/goals/goal7"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-energy-yellow to-energy-green text-white p-8 rounded-2xl text-center font-semibold hover:shadow-lg transition-shadow flex flex-col items-center space-y-3"
            >
              <Heart className="w-12 h-12" />
              <span>Learn About SDG 7</span>
              <ArrowRight className="w-5 h-5" />
            </motion.a>
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-energy-green via-energy-blue to-energy-yellow p-12 rounded-2xl text-white text-center"
        >
          <h2 className="text-3xl font-bold mb-6">Together, We Can Build India's Clean Energy Future</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            India's transition to clean energy is not just an environmental imperative—it's an opportunity to create a more equitable, prosperous nation for everyone.
          </p>
          <p className="text-lg font-semibold">
            Your actions matter. Start today.
          </p>
        </motion.div>
      </div>
    </div>
  )
}

export default TakeAction
