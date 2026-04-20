
import { FiBarChart2, FiBriefcase, FiGrid, FiPlusCircle } from 'react-icons/fi';
import { NavLink } from 'react-router-dom';

const navLinks = [
  { to: '/dashboard', label: 'Dashboard', icon: FiGrid },
  { to: '/applications', label: 'Applications', icon: FiBriefcase },
  { to: '/applications/new', label: 'Add Application', icon: FiPlusCircle },
  { to: '/analytics', label: 'Analytics', icon: FiBarChart2 },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-teal-700">
            Smart Job Tracker
          </p>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900">
            Career pipeline dashboard
          </h1>
        </div>
        <nav className="flex flex-wrap gap-2">
          {navLinks.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-teal-600 text-white shadow-lg shadow-teal-200'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`
              }
            >
              <Icon className="text-base" />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
