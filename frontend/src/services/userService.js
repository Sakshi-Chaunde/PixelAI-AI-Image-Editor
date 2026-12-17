import api from './api';

export const getUserProfile = async () => {
  const { data } = await api.get('/user/profile');
  return data.user;
};

export const updateUserProfile = async (name) => {
  const { data } = await api.put('/user/profile', { name });
  return data.user;
};

export const uploadUserProfileImage = async (file) => {
  const formData = new FormData();
  formData.append('image', file);
  const { data } = await api.post('/user/profile-image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data.user;
};

export const getDashboardStats = async () => {
  const { data } = await api.get('/user/dashboard-stats');
  return data.stats;
};
