import { useMemo, useState } from 'react';
import { FiBookmark, FiFolderPlus } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import Filters from '../components/Filters';
import JobCard from '../components/JobCard';
import SearchBar from '../components/SearchBar';
import useApplications from '../hooks/useApplications';
import useDebounce from '../hooks/useDebounce';
import { sortApplications } from '../utils/helpers';

const tabs = ['All', 'Applied', 'Interviewing', 'Offer', 'Rejected', 'Bookmarked'];

function EmptyState() {
  return (
    <div className="glass-panel flex min-h-[280px] flex-col items-center justify-center gap-4 p-8 text-center">
      <div className="rounded-full bg-teal-50 p-4 text-teal-600">
        <FiFolderPlus className="text-3xl" />
      </div>
      <div>
        <h3 className="text-xl font-semibold text-slate-900">No applications match right now</h3>
        <p className="mt-2 max-w-md text-sm text-slate-500">
          Try widening your filters or search terms. Your next opportunity is probably one quick tweak away.
        </p>
      </div>
    </div>
  );
}

export default function Applications() {
  const { applications, deleteApplication, toggleBookmark, loading } = useApplications();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('All');
  const [filters, setFilters] = useState({ status: '', platform: '', location: '' });
  const [sortBy, setSortBy] = useState('date-newest');
  const debouncedSearch = useDebounce(search, 500);

  const filterOptions = useMemo(
    () => ({
      statuses: [...new Set(applications.map((application) => application.status))],
      platforms: [...new Set(applications.map((application) => application.platform))],
      locations: [...new Set(applications.map((application) => application.location))],
    }),
    [applications],
  );

  const filteredApplications = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    return sortApplications(
      applications.filter((application) => {
        const matchesSearch =
          !query ||
          application.company.toLowerCase().includes(query) ||
          application.role.toLowerCase().includes(query);

        const matchesTab =
          activeTab === 'All'
            ? true
            : activeTab === 'Bookmarked'
              ? application.bookmarked
              : application.status === activeTab;

        const matchesStatus = !filters.status || application.status === filters.status;
        const matchesPlatform = !filters.platform || application.platform === filters.platform;
        const matchesLocation = !filters.location || application.location === filters.location;

        return matchesSearch && matchesTab && matchesStatus && matchesPlatform && matchesLocation;
      }),
      sortBy,
    );
  }, [activeTab, applications, debouncedSearch, filters.location, filters.platform, filters.status, sortBy]);

  function handleDelete(id) {
    toast.info(
      <div className="space-y-3">
        <p className="text-sm font-medium text-slate-900">Delete this application from your tracker?</p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              deleteApplication(id);
              toast.dismiss();
              toast.success('Application deleted');
            }}
            className="rounded-full bg-rose-500 px-4 py-2 text-xs font-semibold text-white"
          >
            Confirm delete
          </button>
          <button
            type="button"
            onClick={() => toast.dismiss()}
            className="rounded-full bg-slate-200 px-4 py-2 text-xs font-semibold text-slate-700"
          >
            Cancel
          </button>
        </div>
      </div>,
      { autoClose: false },
    );
  }

  function handleToggleBookmark(id) {
    toggleBookmark(id);
    toast.success('Bookmark updated');
  }

  if (loading) {
    return (
      <div className="glass-panel flex min-h-[320px] items-center justify-center">
        <div className="flex items-center gap-3 text-slate-600">
          <span className="spinner" />
          Syncing applications...
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="glass-panel p-5">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Applications</h2>
              <p className="text-sm text-slate-500">
                Filter and search your entire pipeline without losing sight of bookmarks or timelines.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/applications/new')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-200 transition hover:bg-teal-700"
            >
              Add Application
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  activeTab === tab
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tab === 'Bookmarked' ? (
                  <span className="inline-flex items-center gap-2">
                    <FiBookmark />
                    {tab}
                  </span>
                ) : (
                  tab
                )}
              </button>
            ))}
          </div>

          <SearchBar value={search} onChange={setSearch} />
          <Filters
            filters={filters}
            filterOptions={filterOptions}
            sortBy={sortBy}
            onFilterChange={(key, value) => setFilters((current) => ({ ...current, [key]: value }))}
            onSortChange={setSortBy}
          />
        </div>
      </section>

      {filteredApplications.length === 0 ? (
        <EmptyState />
      ) : (
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredApplications.map((application) => (
            <JobCard
              key={application.id}
              application={application}
              onEdit={(applicationId) => navigate(`/applications/${applicationId}`)}
              onDelete={handleDelete}
              onToggleBookmark={handleToggleBookmark}
            />
          ))}
        </section>
      )}
    </div>
  );
}
