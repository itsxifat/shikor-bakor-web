export default function StatsCard({ label, value, icon, color = 'terracotta' }) {
  const colors = {
    terracotta: 'text-[#C4813A] bg-[#C4813A]/10',
    green: 'text-[#2D5016] bg-[#2D5016]/10',
    amber: 'text-[#8B6914] bg-[#8B6914]/10',
    red: 'text-red-400 bg-red-400/10',
  }

  return (
    <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-400 text-sm mb-1">{label}</p>
          <p className="text-3xl font-bold text-white">{value}</p>
        </div>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colors[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  )
}
