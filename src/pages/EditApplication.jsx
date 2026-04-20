import { yupResolver } from '@hookform/resolvers/yup';
import { format } from 'date-fns';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useNavigate, useParams } from 'react-router-dom';
import * as yup from 'yup';
import useApplications from '../hooks/useApplications';
import { PLATFORM_OPTIONS, STATUS_OPTIONS } from '../utils/helpers';

const schema = yup.object({
  company: yup.string().required('Company name is required'),
  role: yup.string().required('Job role is required'),
  location: yup.string().default(''),
  salary: yup.number().typeError('Salary must be a number').default(0),
  platform: yup.string().default('LinkedIn'),
  status: yup.string().default('Applied'),
  appliedDate: yup.string().required('Applied date is required'),
  interviewDate: yup.string().nullable(),
  notes: yup.string().default(''),
});

export default function EditApplication() {
  const { id } = useParams();
  const { applications, updateApplication, loading } = useApplications();
  const navigate = useNavigate();
  const application = applications.find((item) => item.id === id);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: application
      ? {
          ...application,
          appliedDate: format(new Date(application.appliedDate), 'yyyy-MM-dd'),
          interviewDate: application.interviewDate ? format(new Date(application.interviewDate), 'yyyy-MM-dd') : '',
        }
      : undefined,
  });

  if (loading) {
    return (
      <div className="glass-panel flex min-h-[320px] items-center justify-center">
        <div className="flex items-center gap-3 text-slate-600">
          <span className="spinner" />
          Loading application...
        </div>
      </div>
    );
  }

  if (!application) {
    return (
      <div className="glass-panel flex min-h-[320px] flex-col items-center justify-center gap-3 text-center">
        <h2 className="text-2xl font-semibold text-slate-900">Application not found</h2>
        <p className="max-w-md text-sm text-slate-500">
          This record may have been deleted already. Head back to the applications page to continue.
        </p>
      </div>
    );
  }

  async function onSubmit(values) {
    updateApplication(id, {
      ...values,
      salary: Number(values.salary) || 0,
      appliedDate: new Date(values.appliedDate).toISOString(),
      interviewDate: values.interviewDate ? new Date(values.interviewDate).toISOString() : null,
    });

    toast.success('Application updated');
    navigate('/applications');
  }

  return (
    <section className="mx-auto max-w-4xl">
      <div className="glass-panel p-6 sm:p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Edit Application</h2>
          <p className="mt-2 text-sm text-slate-500">
            Update the latest status, compensation, or interview notes for this role.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Company Name</label>
            <input {...register('company')} className="field-input" />
            <p className="mt-1 text-xs text-rose-500">{errors.company?.message}</p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Job Role</label>
            <input {...register('role')} className="field-input" />
            <p className="mt-1 text-xs text-rose-500">{errors.role?.message}</p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Location</label>
            <input {...register('location')} className="field-input" />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Salary Range</label>
            <input type="number" {...register('salary')} className="field-input" />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Platform</label>
            <select {...register('platform')} className="field-input">
              {PLATFORM_OPTIONS.map((platform) => (
                <option key={platform} value={platform}>
                  {platform}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Status</label>
            <select {...register('status')} className="field-input">
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Applied Date</label>
            <input type="date" {...register('appliedDate')} className="field-input" />
            <p className="mt-1 text-xs text-rose-500">{errors.appliedDate?.message}</p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Interview Date</label>
            <input type="date" {...register('interviewDate')} className="field-input" />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium text-slate-700">Notes</label>
            <textarea rows="5" {...register('notes')} className="field-input resize-none" />
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 rounded-full bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-200 transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? <span className="spinner border-white/30 border-t-white" /> : null}
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
