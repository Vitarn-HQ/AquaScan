import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Waves, Droplets, MapPin, AlertTriangle, TrendingUp, Activity, Camera } from 'lucide-react'
import DetectionMap from './components/DetectionMap'
import SensorGrid from './components/SensorGrid'
import Analytics from './components/Analytics'

function App() {
  const [detections, setDetections] = useState([])
  const [sensors, setSensors] = useState([])
  const [stats, setStats] = useState({
    totalPlastic: 0,
    areaCovered: 0,
    activeSensors: 0,
    cleanupRate: 0
  })

  useEffect(() => {
    fetchSensors()
    fetchDetections()
    const interval = setInterval(() => {
      fetchDetections()
    }, 10000)
    return () => clearInterval(interval)
  }, [])

  const fetchSensors = async () => {
    try {
      const response = await fetch('/api/sensors')
      const data = await response.json()
      setSensors(data)
      
      const activeSensors = data.filter(s => s.status === 'active').length
      const areaCovered = data.reduce((sum, s) => sum + s.coverage_area, 0)
      
      setStats(prev => ({
        ...prev,
        activeSensors,
        areaCovered
      }))
    } catch (error) {
      console.error('Error fetching sensors:', error)
    }
  }

  const fetchDetections = async () => {
    try {
      const response = await fetch('/api/detections')
      const data = await response.json()
      setDetections(data)
      
      const totalPlastic = data.reduce((sum, d) => sum + d.estimated_weight, 0)
      
      setStats(prev => ({
        ...prev,
        totalPlastic,
        cleanupRate: (totalPlastic / (prev.areaCovered || 1) * 100).toFixed(1)
      }))
    } catch (error) {
      console.error('Error fetching detections:', error)
    }
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="glass-card sticky top-4 mx-4 mt-4 p-4 z-50"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Waves className="w-8 h-8 text-ocean-blue" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-ocean-blue to-ocean-teal bg-clip-text text-transparent">
              AquaScan
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 glass-card">
              <Activity className="w-5 h-5 text-ocean-green" />
              <span className="text-sm">System Active</span>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Stats Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="max-w-7xl mx-auto px-4 py-6"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass-card p-4">
            <div className="flex items-center gap-3">
              <Droplets className="w-6 h-6 text-ocean-blue" />
              <div>
                <p className="text-gray-400 text-sm">Plastic Detected</p>
                <p className="text-2xl font-bold">{stats.totalPlastic.toLocaleString()} kg</p>
              </div>
            </div>
          </div>
          <div className="glass-card p-4">
            <div className="flex items-center gap-3">
              <MapPin className="w-6 h-6 text-ocean-cyan" />
              <div>
                <p className="text-gray-400 text-sm">Area Covered</p>
                <p className="text-2xl font-bold">{stats.areaCovered.toLocaleString()} km²</p>
              </div>
            </div>
          </div>
          <div className="glass-card p-4">
            <div className="flex items-center gap-3">
              <Camera className="w-6 h-6 text-ocean-teal" />
              <div>
                <p className="text-gray-400 text-sm">Active Sensors</p>
                <p className="text-2xl font-bold">{stats.activeSensors}</p>
              </div>
            </div>
          </div>
          <div className="glass-card p-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-6 h-6 text-ocean-green" />
              <div>
                <p className="text-gray-400 text-sm">Cleanup Rate</p>
                <p className="text-2xl font-bold">{stats.cleanupRate}%</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="max-w-7xl mx-auto px-4 pb-12 space-y-6"
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <DetectionMap detections={detections} />
          </div>
          <div>
            <SensorGrid sensors={sensors} />
          </div>
        </div>

        <Analytics detections={detections} />
      </motion.div>
    </div>
  )
}

export default App
