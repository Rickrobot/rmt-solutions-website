export default function StatCard({ value, label, sublabel }) {
  return (
    <div className="border-t-2 border-veil pt-5">
      <div className="text-7xl lg:text-8xl font-display font-semibold text-white leading-none mb-4">{value}</div>
      <div className="text-white font-semibold text-lg mb-1">{label}</div>
      {sublabel && <div className="text-gray-400 text-base">{sublabel}</div>}
    </div>
  )
}
