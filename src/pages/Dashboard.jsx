import { FiArrowRight, FiBriefcase, FiCheckCircle, FiClock, FiXCircle } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import BarChart from '../components/Charts/BarChart';
import PieChart from '../components/Charts/PieChart';
import JobCard from '../components/JobCard';
import useApplications from '../hooks/useApplications';
import {
  getMonthlyApplicationsData,
  getStatusChartData,
  getSummaryStats,
} from '../utils/helpers';

function LoadingState() {
  return (
    <div className="glass-panel flex min-h-[320px] items-center justify-center">
      <div className="flex items-center gap-3 text-slate-600">
        <span className="spinner" />
        Loading your job tracker...
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { applications, loading, toggleBookmark } = useApplications();
  const navigate = useNavigate();
  const stats = getSummaryStats(applications);
  const recentApplications = [...applications].slice(0, 5);

  if (loading) {
    return <LoadingState />;
  }

  const statCards = [
    { label: 'Total Applications', value: stats.total, icon: FiBriefcase, accent: 'bg-sky-100 text-sky-700' },
    { label: 'Interviews Scheduled', value: stats.interviews, icon: FiClock, accent: 'bg-amber-100 text-amber-700' },
    { label: 'Offers Received', value: stats.offers, icon: FiCheckCircle, accent: 'bg-emerald-100 text-emerald-700' },
    { label: 'Rejections', value: stats.rejections, icon: FiXCircle, accent: 'bg-rose-100 text-rose-700' },
  ];

  function handleToggleBookmark(id) {
    toggleBookmark(id);
    toast.success('Bookmark updated');
  }

  return (
    <div className="space-y-6">
      <section className="glass-panel overflow-hidden p-6">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-700">Overview</p>
            <h2 className="mt-2 max-w-2xl text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Stay on top of every application, interview, and offer from one focused workspace.
            </h2>
            <p className="mt-4 max-w-2xl text-slate-600">
              Track momentum across your job search, spot pipeline gaps quickly, and jump into the next priority with fewer clicks.
            </p>
          </div>
          <div className="flex justify-start lg:justify-end">
            <Link
              to="/applications/new"
              className="inline-flex items-center gap-2 rounded-full bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-200 transition hover:bg-teal-700"
            >
              Add Application
              <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map(({ label, value, icon: Icon, accent }) => (
          <article key={label} className="stat-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">{label}</p>
                <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">{value}</p>
              </div>
              <span className={`rounded-2xl p-3 ${accent}`}>
                <Icon className="text-xl" />
              </span>
            </div>
          </article>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <PieChart data={getStatusChartData(applications)} />
        <BarChart data={getMonthlyApplicationsData(applications)} title="Applications Per Month" />
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="section-title">Recent Applications</h3>
          <Link to="/applications" className="text-sm font-semibold text-teal-700 transition hover:text-teal-800">
            View all
          </Link>
        </div>
        <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          {recentApplications.map((application) => (
            <JobCard
              key={application.id}
              application={application}
              onEdit={(id) => navigate(`/applications/${id}`)}
              onDelete={() => {}}
              onToggleBookmark={handleToggleBookmark}
              disableDelete
            />
          ))}
        </div>
      </section>
    </div>
  );
}
