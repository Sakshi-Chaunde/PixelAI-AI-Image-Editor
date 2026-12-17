import api from './api';

export const getRecentProjects = async () => {
  const { data } = await api.get('/projects/recent');
  return data.projects;
};
