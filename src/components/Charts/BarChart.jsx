import {
  Bar,
  BarChart as RechartsBarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export default function BarChart({
  data,
  title,
  dataKey = 'applications',
  color = '#0f766e',
  xAxisKey = 'month',
  legendLabel = 'Applications',
}) {
  return (
    <div className="glass-panel h-80 p-5">
      <h3 className="section-title mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height="88%">
        <RechartsBarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey={xAxisKey} stroke="#64748b" />
          <YAxis allowDecimals={false} stroke="#64748b" />
          <Tooltip />
          <Legend />
          <Bar dataKey={dataKey} name={legendLabel} fill={color} radius={[12, 12, 0, 0]} />
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  );
}
