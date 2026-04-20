import { format, parseISO, startOfMonth, subMonths } from 'date-fns';

export const STATUS_OPTIONS = ['Applied', 'Interviewing', 'Offer', 'Rejected'];
export const PLATFORM_OPTIONS = ['LinkedIn', 'Referral', 'Company Site', 'Naukri', 'Wellfound'];

export function formatDisplayDate(dateString, dateFormat = 'dd MMM yyyy') {
  if (!dateString) {
    return 'Not scheduled';
  }

  return format(parseISO(dateString), dateFormat);
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

export function deriveCompanyDomain(companyName) {
  return `${companyName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'company'}.com`;
}

export function getStatusClasses(status) {
  const styles = {
    Applied: 'bg-sky-100 text-sky-700',
    Interviewing: 'bg-amber-100 text-amber-700',
    Offer: 'bg-emerald-100 text-emerald-700',
    Rejected: 'bg-rose-100 text-rose-700',
  };

  return styles[status] || 'bg-slate-100 text-slate-700';
}

export function buildSeedApplications(mockJobs = []) {
  const today = new Date();
  const realisticSeeds = [
    {
      id: crypto.randomUUID(),
      company: 'Google',
      role: 'Frontend Engineer',
      location: 'Bengaluru',
      salary: 3200000,
      platform: 'LinkedIn',
      status: 'Interviewing',
      appliedDate: subMonths(today, 1).toISOString(),
      interviewDate: new Date(today.getTime() + 86400000 * 4).toISOString(),
      notes: 'Recruiter screen cleared, preparing for UI systems round.',
      bookmarked: true,
    },
    {
      id: crypto.randomUUID(),
      company: 'Microsoft',
      role: 'Software Engineer II',
      location: 'Hyderabad',
      salary: 2800000,
      platform: 'Referral',
      status: 'Applied',
      appliedDate: subMonths(today, 2).toISOString(),
      interviewDate: null,
      notes: 'Referral submitted through ex-colleague from Azure team.',
      bookmarked: false,
    },
    {
      id: crypto.randomUUID(),
      company: 'Atlassian',
      role: 'React Developer',
      location: 'Remote',
      salary: 2600000,
      platform: 'Company Site',
      status: 'Offer',
      appliedDate: subMonths(today, 1).toISOString(),
      interviewDate: new Date(today.getTime() + 86400000 * 2).toISOString(),
      notes: 'Offer discussion expected this week.',
      bookmarked: true,
    },
    {
      id: crypto.randomUUID(),
      company: 'Amazon',
      role: 'SDE I',
      location: 'Chennai',
      salary: 2100000,
      platform: 'Naukri',
      status: 'Rejected',
      appliedDate: subMonths(today, 3).toISOString(),
      interviewDate: null,
      notes: 'Rejected after online assessment.',
      bookmarked: false,
    },
    {
      id: crypto.randomUUID(),
      company: 'Swiggy',
      role: 'Frontend Platform Engineer',
      location: 'Bengaluru',
      salary: 2400000,
      platform: 'LinkedIn',
      status: 'Applied',
      appliedDate: subMonths(today, 1).toISOString(),
      interviewDate: null,
      notes: 'Hiring manager engaged with follow-up note on portfolio.',
      bookmarked: true,
    },
    {
      id: crypto.randomUUID(),
      company: 'Razorpay',
      role: 'UI Engineer',
      location: 'Remote',
      salary: 2300000,
      platform: 'Wellfound',
      status: 'Interviewing',
      appliedDate: subMonths(today, 2).toISOString(),
      interviewDate: new Date(today.getTime() + 86400000 * 7).toISOString(),
      notes: 'System design round scheduled for payments dashboard.',
      bookmarked: false,
    },
    {
      id: crypto.randomUUID(),
      company: 'Zomato',
      role: 'Product Engineer',
      location: 'Gurugram',
      salary: 2200000,
      platform: 'Referral',
      status: 'Applied',
      appliedDate: subMonths(today, 4).toISOString(),
      interviewDate: null,
      notes: 'Waiting on recruiter reply.',
      bookmarked: false,
    },
    {
      id: crypto.randomUUID(),
      company: 'Adobe',
      role: 'Full Stack Developer',
      location: 'Noida',
      salary: 3000000,
      platform: 'Company Site',
      status: 'Offer',
      appliedDate: subMonths(today, 5).toISOString(),
      interviewDate: new Date(today.getTime() + 86400000 * 10).toISOString(),
      notes: 'Compensation review pending.',
      bookmarked: true,
    },
  ];

  return [...realisticSeeds, ...mockJobs];
}

export function getSummaryStats(applications) {
  return {
    total: applications.length,
    interviews: applications.filter((application) => application.status === 'Interviewing').length,
    offers: applications.filter((application) => application.status === 'Offer').length,
    rejections: applications.filter((application) => application.status === 'Rejected').length,
  };
}

export function getStatusChartData(applications) {
  return STATUS_OPTIONS.map((status) => ({
    name: status,
    value: applications.filter((application) => application.status === status).length,
  })).filter((entry) => entry.value > 0);
}

export function getMonthlyApplicationsData(applications) {
  return Array.from({ length: 6 }, (_, index) => {
    const month = startOfMonth(subMonths(new Date(), 5 - index));
    return {
      month: format(month, 'MMM'),
      applications: applications.filter((application) => {
        const appliedMonth = startOfMonth(parseISO(application.appliedDate));
        return appliedMonth.getTime() === month.getTime();
      }).length,
    };
  });
}

export function getTopPlatformsData(applications) {
  const totals = applications.reduce((accumulator, application) => {
    accumulator[application.platform] = (accumulator[application.platform] || 0) + 1;
    return accumulator;
  }, {});

  return Object.entries(totals)
    .map(([platform, total]) => ({ platform, total }))
    .sort((left, right) => right.total - left.total);
}

export function sortApplications(applications, sortBy) {
  const sortedApplications = [...applications];

  switch (sortBy) {
    case 'date-oldest':
      return sortedApplications.sort(
        (left, right) => new Date(left.appliedDate) - new Date(right.appliedDate),
      );
    case 'salary-high':
      return sortedApplications.sort((left, right) => right.salary - left.salary);
    case 'salary-low':
      return sortedApplications.sort((left, right) => left.salary - right.salary);
    case 'company-asc':
      return sortedApplications.sort((left, right) => left.company.localeCompare(right.company));
    case 'company-desc':
      return sortedApplications.sort((left, right) => right.company.localeCompare(left.company));
    case 'date-newest':
    default:
      return sortedApplications.sort(
        (left, right) => new Date(right.appliedDate) - new Date(left.appliedDate),
      );
  }
}
