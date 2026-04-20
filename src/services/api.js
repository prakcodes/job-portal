import axios from 'axios';

const api = axios.create({
  baseURL: 'https://dummyjson.com',
});

export async function fetchMockJobs() {
  const { data } = await api.get('/products?limit=4');

  return (data.products ?? []).map((product, index) => ({
    id: crypto.randomUUID(),
    company: product.brand || `Company ${index + 1}`,
    role: product.title,
    location: ['Remote', 'Bengaluru', 'Hyderabad', 'Pune'][index % 4],
    salary: Math.round((product.price + 18) * 9000),
    platform: ['LinkedIn', 'Company Site', 'Referral', 'Naukri'][index % 4],
    status: ['Applied', 'Interviewing', 'Offer', 'Rejected'][index % 4],
    appliedDate: new Date(Date.now() - index * 86400000 * 10).toISOString(),
    interviewDate:
      index % 2 === 0 ? new Date(Date.now() + (index + 1) * 86400000 * 4).toISOString() : null,
    notes: product.description,
    bookmarked: index % 2 === 0,
  }));
}

export default api;
