import api from './api';

export const getCreditBalance = async () => {
  const { data } = await api.get('/credits/balance');
  return data.credits;
};

export const getCreditHistory = async ({ page = 1, limit = 15, type = 'all' } = {}) => {
  const params = new URLSearchParams({ page, limit });
  if (type && type !== 'all') params.append('type', type);
  const { data } = await api.get(`/credits/history?${params.toString()}`);
  return data;
};

export const getCreditSummary = async () => {
  const { data } = await api.get('/credits/summary');
  return data.summary;
};
