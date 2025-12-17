export default function StatsCard({ label, value }) {
  return (
    <div className="border rounded p-4">
      <div className="text-sm opacity-70">{label}</div>
      <div className="text-2xl font-semibold">{value}</div>
    </div>
  );
}
