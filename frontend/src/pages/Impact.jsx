import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { TrendingUp, Zap, Globe } from 'lucide-react'

const Impact = () => {
  const [counters, setCounters] = useState({
    electricity: 0,
    renewable: 0,
    solar: 0,
    investment: 0
  })

  useEffect(() => {
    const intervals = []
    const targets = { electricity: 99, renewable: 42, solar: 70, investment: 2.5 }
    
    Object.entries(targets).forEach(([key, target]) => {
      let current = 0
      const interval = setInterval(() => {
        current += target / 50
        if (current >= target) {
          current = target
          clearInterval(interval)
        }
        setCounters(prev => ({ ...prev, [key]: current }))
      }, 30)
      intervals.push(interval)
    })

    return () => intervals.forEach(clearInterval)
  }, [])

  const chartData = [
    { year: '2015', renewable: 12, fossil: 88 },
    { year: '2017', renewable: 18, fossil: 82 },
    { year: '2019', renewable: 25, fossil: 75 },
    { year: '2021', renewable: 32, fossil: 68 },
    { year: '2023', renewable: 42, fossil: 58 },
    { year: '2025', renewable: 50, fossil: 50 }
  ]

  const energyMix = [
    { name: 'Solar', value: 40, color: '#fbbf24' },
    { name: 'Wind', value: 24, color: '#3b82f6' },
    { name: 'Hydro', value: 20, color: '#10b981' },
    { name: 'Other', value: 16, color: '#8b5cf6' }
  ]

  const stateData = [
    { state: 'Rajasthan', renewable: 45 },
    { state: 'Tamil Nadu', renewable: 42 },
    { state: 'Gujarat', renewable: 38 },
    { state: 'Karnataka', renewable: 35 },
    { state: 'Maharashtra', renewable: 32 }
  ]

  const insights = [
    {
      icon: TrendingUp,
      title: 'Rapid Growth',
      description: 'India\'s renewable energy capacity is growing at 20% annually, making it one of the fastest-growing renewable markets globally.'
    },
    {
      icon: Zap,
      title: 'Cost Reduction',
      description: 'Solar costs have dropped 90% and wind costs 70% over the past decade, making clean energy increasingly affordable.'
    },
    {
      icon: Globe,
      title: 'Global Leadership',
      description: 'India is the 4th largest renewable energy producer and committed to 500 GW capacity by 2030.'
    }
  ]

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative h-96 md:h-[500px] overflow-hidden bg-gradient-to-br from-blue-900 to-green-900"
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-6xl font-bold text-white mb-4"
            >
              India's Energy <span className="gradient-text">Growth & Data</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-200 max-w-2xl mx-auto"
            >
              Statistics and insights on India's renewable energy expansion
            </motion.p>
          </div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Key Statistics */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-800">India's Energy Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl border border-green-100"
            >
              <p className="text-5xl font-bold text-green-600 mb-2">{counters.electricity.toFixed(0)}%</p>
              <p className="text-gray-700 font-semibold">Electricity Access</p>
              <p className="text-sm text-gray-500 mt-2">Achieved through Saubhagya Yojana</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-yellow-50 to-amber-50 p-8 rounded-2xl border border-yellow-100"
            >
              <p className="text-5xl font-bold text-yellow-600 mb-2">{counters.renewable.toFixed(0)} GW</p>
              <p className="text-gray-700 font-semibold">Renewable Capacity</p>
              <p className="text-sm text-gray-500 mt-2">Installed as of 2024</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-orange-50 to-red-50 p-8 rounded-2xl border border-orange-100"
            >
              <p className="text-5xl font-bold text-orange-600 mb-2">{counters.solar.toFixed(0)} GW</p>
              <p className="text-gray-700 font-semibold">Solar Capacity</p>
              <p className="text-sm text-gray-500 mt-2">Largest renewable source</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl border border-blue-100"
            >
              <p className="text-5xl font-bold text-blue-600 mb-2">₹{counters.investment.toFixed(1)}T</p>
              <p className="text-gray-700 font-semibold">Clean Energy Investment</p>
              <p className="text-sm text-gray-500 mt-2">Annual investment in India</p>
            </motion.div>
          </div>
        </motion.div>

        {/* Charts Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-800">India's Energy Trends</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Line Chart */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
            >
              <h3 className="text-xl font-bold mb-6 text-gray-800">Renewable Energy Growth in India</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="renewable" stroke="#10b981" strokeWidth={3} name="Renewable %" />
                  <Line type="monotone" dataKey="fossil" stroke="#ef4444" strokeWidth={3} name="Fossil %" />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Pie Chart */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
            >
              <h3 className="text-xl font-bold mb-6 text-gray-800">India's Renewable Energy Mix</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={energyMix}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {energyMix.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>
          </div>
        </motion.div>

        {/* State Data */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-800">Renewable Energy by State</h2>
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={stateData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="state" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="renewable" fill="#10b981" name="Renewable Capacity (GW)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Key Insights */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-800">Key Insights</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {insights.map((insight, index) => {
              const Icon = insight.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-green-50 to-blue-50 p-8 rounded-2xl border border-green-100"
                >
                  <div className="bg-gradient-to-br from-energy-green to-energy-blue p-4 rounded-xl w-fit mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{insight.title}</h3>
                  <p className="text-gray-600">{insight.description}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-energy-green via-energy-blue to-energy-yellow p-12 rounded-2xl text-white text-center"
        >
          <h2 className="text-3xl font-bold mb-6">India's Clean Energy Future</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            With continued investment and innovation, India can achieve its 500 GW renewable target by 2030 and lead the global clean energy transition.
          </p>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="/solutions"
            className="inline-block bg-white text-energy-green px-8 py-4 rounded-full font-semibold hover:shadow-lg transition-shadow"
          >
            Explore Renewable Solutions
          </motion.a>
        </motion.div>
      </div>
    </div>
  )
}

export default Impact
