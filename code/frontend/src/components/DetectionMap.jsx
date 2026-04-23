import { motion } from 'framer-motion'
import { MapPin, AlertTriangle, Droplets } from 'lucide-react'

const DetectionMap = ({ detections }) => {
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'bg-red-500'
      case 'medium': return 'bg-yellow-500'
      case 'low': return 'bg-ocean-green'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="glass-card p-6">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <MapPin className="w-6 h-6 text-ocean-blue" />
        Detection Map
      </h2>

      <div className="relative h-96 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl overflow-hidden">
        {/* Simulated Map Background */}
        <div className="absolute inset-0 opacity-30">
          <svg className="w-full h-full" viewBox="0 0 400 300">
            <path d="M0,150 Q100,100 200,150 T400,150" stroke="#0ea5e9" strokeWidth="2" fill="none" opacity="0.5"/>
            <path d="M0,200 Q150,150 300,200 T400,180" stroke="#06b6d4" strokeWidth="2" fill="none" opacity="0.5"/>
            <circle cx="200" cy="150" r="80" stroke="#14b8a6" strokeWidth="1" fill="none" opacity="0.3"/>
          </svg>
        </div>

        {/* Detection Points */}
        {detections.map((detection, index) => (
          <motion.div
            key={detection.id}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute"
            style={{
              left: `${detection.x}%`,
              top: `${detection.y}%`
            }}
          >
            <div className={`w-4 h-4 rounded-full ${getSeverityColor(detection.severity)} animate-pulse`} />
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black/70 backdrop-blur-sm px-2 py-1 rounded text-xs whitespace-nowrap">
              {detection.estimated_weight} kg
            </div>
          </motion.div>
        ))}

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm p-3 rounded-lg">
          <div className="text-xs font-semibold mb-2">Severity</div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span>High</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <span>Medium</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className="w-3 h-3 rounded-full bg-ocean-green" />
              <span>Low</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Detections List */}
      <div className="mt-4 space-y-2">
        <h3 className="font-semibold text-sm text-gray-400">Recent Detections</h3>
        {detections.slice(0, 5).map((detection) => (
          <div key={detection.id} className="flex items-center gap-3 p-2 bg-glass-100 rounded-lg">
            <div className={`w-2 h-2 rounded-full ${getSeverityColor(detection.severity)}`} />
            <div className="flex-1">
              <div className="text-sm">{detection.location}</div>
              <div className="text-xs text-gray-400">{detection.plastic_type}</div>
            </div>
            <div className="text-sm font-semibold">{detection.estimated_weight} kg</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default DetectionMap
