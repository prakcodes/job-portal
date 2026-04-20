import BarChart from '../components/Charts/BarChart';
import PieChart from '../components/Charts/PieChart';
import useApplications from '../hooks/useApplications';
import {
  getMonthlyApplicationsData,
  getStatusChartData,
  getSummaryStats,
  getTopPlatformsData,
} from '../utils/helpers';

export default function Analytics() {
  const { applications, loading } = useApplications();
  const stats = getSummaryStats(applications);

  if (loading) {
    return (
      <div className="glass-panel flex min-h-[320px] items-center justify-center">
        <div className="flex items-center gap-3 text-slate-600">
          <span className="spinner" />
          Loading analytics...
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="glass-panel p-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Analytics</h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-500">
          Use these charts to understand where your pipeline is strongest, where applications are stalling, and which channels are returning the most traction.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <article className="stat-card">
          <p className="text-sm text-slate-500">Total Applications</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">{stats.total}</p>
        </article>
        <article className="stat-card">
          <p className="text-sm text-slate-500">Interviews</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">{stats.interviews}</p>
        </article>
        <article className="stat-card">
          <p className="text-sm text-slate-500">Offers</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">{stats.offers}</p>
        </article>
        <article className="stat-card">
          <p className="text-sm text-slate-500">Rejections</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">{stats.rejections}</p>
        </article>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <PieChart data={getStatusChartData(applications)} />
        <BarChart data={getMonthlyApplicationsData(applications)} title="Applications Over Time" />
      </section>

      <section>
        <BarChart
          data={getTopPlatformsData(applications)}
          title="Top Platforms Used"
          dataKey="total"
          xAxisKey="platform"
          legendLabel="Applications"
          color="#2563eb"
        />
      </section>
    </div>
  );
}
