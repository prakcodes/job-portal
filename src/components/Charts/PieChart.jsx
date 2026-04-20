import {
  Cell,
  Legend,
  Pie,
  PieChart as RechartsPieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

const COLORS = ['#0ea5e9', '#f59e0b', '#10b981', '#ef4444'];

export default function PieChart({ data }) {
  return (
    <div className="glass-panel h-80 p-5">
      <h3 className="section-title mb-4">Application Status Split</h3>
      <ResponsiveContainer width="100%" height="88%">
        <RechartsPieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={62} outerRadius={92} paddingAngle={4}>
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </RechartsPieChart>
      </ResponsiveContainer>
    </div>
  );
}
