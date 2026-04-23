import { motion } from 'framer-motion'
import { Camera, Activity, Waves, Battery } from 'lucide-react'

const SensorGrid = ({ sensors }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-ocean-green'
      case 'warning': return 'text-yellow-400'
      case 'offline': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }

  const getStatusBg = (status) => {
    switch (status) {
      case 'active': return 'bg-ocean-green'
      case 'warning': return 'bg-yellow-400'
      case 'offline': return 'bg-red-400'
      default: return 'bg-gray-400'
    }
  }

  return (
    <div className="glass-card p-6">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <Camera className="w-6 h-6 text-ocean-cyan" />
        Sensor Network
      </h2>

      <div className="space-y-3">
        {sensors.map((sensor) => (
          <motion.div
            key={sensor.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-3 bg-glass-100 rounded-xl border border-glass-200"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${getStatusBg(sensor.status)} animate-pulse`} />
                <span className="font-semibold">{sensor.name}</span>
              </div>
              <span className={`text-xs capitalize ${getStatusColor(sensor.status)}`}>{sensor.status}</span>
            </div>

            <div className="space-y-1 text-sm">
              <div className="flex items-center gap-2 text-gray-400">
                <Waves className="w-3 h-3" />
                <span>Depth: {sensor.depth}m</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Activity className="w-3 h-3" />
                <span>Coverage: {sensor.coverage_area} km²</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Battery className="w-3 h-3" />
                <span>Battery: {sensor.battery_level}%</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default SensorGrid
