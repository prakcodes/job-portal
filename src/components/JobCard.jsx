import { useState } from 'react';
import { FiBookmark, FiEdit2, FiMapPin, FiTrash2 } from 'react-icons/fi';
import {
  deriveCompanyDomain,
  formatCurrency,
  formatDisplayDate,
  getStatusClasses,
} from '../utils/helpers';

function CompanyLogo({ company }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-100 text-lg font-semibold text-teal-700">
        {company.charAt(0)}
      </div>
    );
  }

  return (
    <img
      src={`https://logo.clearbit.com/${deriveCompanyDomain(company)}`}
      alt={`${company} logo`}
      className="h-12 w-12 rounded-2xl border border-slate-100 bg-white object-contain p-2"
      onError={() => setHasError(true)}
    />
  );
}

export default function JobCard({ application, onEdit, onDelete, onToggleBookmark, disableDelete = false }) {
  return (
    <article className="glass-panel flex h-full flex-col gap-4 p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <CompanyLogo company={application.company} />
          <div>
            <h3 className="text-lg font-semibold text-slate-900">{application.company}</h3>
            <p className="text-sm text-slate-600">{application.role}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onToggleBookmark(application.id)}
          className={`rounded-full p-2 transition ${
            application.bookmarked ? 'bg-amber-100 text-amber-500' : 'bg-slate-100 text-slate-400'
          }`}
          aria-label="Toggle bookmark"
        >
          <FiBookmark className={application.bookmarked ? 'fill-current' : ''} />
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className={`rounded-full px-3 py-1 font-medium ${getStatusClasses(application.status)}`}>
          {application.status}
        </span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600">{application.platform}</span>
      </div>

      <div className="grid gap-2 text-sm text-slate-600">
        <p className="flex items-center gap-2">
          <FiMapPin className="text-slate-400" />
          {application.location}
        </p>
        <p>Applied on {formatDisplayDate(application.appliedDate)}</p>
        <p className="text-base font-semibold text-slate-900">{formatCurrency(application.salary)}</p>
      </div>

      <div className="mt-auto flex items-center gap-2 pt-2">
        <button
          type="button"
          onClick={() => onEdit(application.id)}
          className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200"
        >
          <FiEdit2 />
          Edit
        </button>
        {!disableDelete ? (
          <button
            type="button"
            onClick={() => onDelete(application.id)}
            className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-4 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-100"
          >
            <FiTrash2 />
            Delete
          </button>
        ) : null}
      </div>
    </article>
  );
}
