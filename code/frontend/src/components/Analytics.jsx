import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, Droplets, AlertTriangle } from 'lucide-react'

const Analytics = ({ detections }) => {
  const detectionTrend = [
    { month: 'Jan', count: 450 },
    { month: 'Feb', count: 520 },
    { month: 'Mar', count: 480 },
    { month: 'Apr', count: 610 },
    { month: 'May', count: 580 },
    { month: 'Jun', count: 720 },
  ]

  const plasticTypes = [
    { name: 'Microplastics', value: 45 },
    { name: 'Bottles', value: 25 },
    { name: 'Bags', value: 15 },
    { name: 'Fishing Gear', value: 10 },
    { name: 'Other', value: 5 },
  ]

  const depthDistribution = [
    { depth: '0-10m', count: 120 },
    { depth: '10-50m', count: 280 },
    { depth: '50-100m', count: 190 },
    { depth: '100m+', count: 80 },
  ]

  const COLORS = ['#0ea5e9', '#06b6d4', '#14b8a6', '#22c55e', '#f59e0b']

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <h3 className="font-bold mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-ocean-blue" />
          Detection Trend
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={detectionTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="month" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.2)' }}
            />
            <Line type="monotone" dataKey="count" stroke="#0ea5e9" strokeWidth={2} dot={{ fill: '#0ea5e9' }} />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-6"
      >
        <h3 className="font-bold mb-4 flex items-center gap-2">
          <Droplets className="w-5 h-5 text-ocean-cyan" />
          Plastic Types
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={plasticTypes}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {plasticTypes.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.2)' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-6 lg:col-span-2"
      >
        <h3 className="font-bold mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-ocean-teal" />
          Depth Distribution
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={depthDistribution}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="depth" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.2)' }}
            />
            <Bar dataKey="count" fill="#06b6d4" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  )
}

export default Analytics
