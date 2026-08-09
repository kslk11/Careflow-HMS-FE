import api from './axios';

// ─── Auth ─────────────────────────────────────────────────────────────────────
export const authApi = {
  login:  (email, password) => api.post('/api/auth/login',  { email, password }),
  signup: (payload)         => api.post('/api/auth/signup', payload),
};

// ─── Admin → Users  →  /api/admin/users/* ────────────────────────────────────
export const adminApi = {
  getAllUsers:      ()             => api.get('/api/admin/users'),
  getUserById:      (id)           => api.get(`/api/admin/users/${id}`),
  updateUser:       (id, payload)  => api.put(`/api/admin/users/${id}`, payload),
  deleteUser:       (id)           => api.delete(`/api/admin/users/${id}`),
  toggleUserStatus: (id)           => api.patch(`/api/admin/users/${id}/toggle-status`),
};

// ─── Hospital  →  /api/hospital/* ────────────────────────────────────────────
export const hospitalApi = {
  // Admin-only
  getAll:   ()                     => api.get('/api/hospital'),
  getById:  (hospitalId)           => api.get(`/api/hospital/${hospitalId}`),
  create:   (payload)              => api.post('/api/hospital', payload),
  update:   (hospitalId, payload)  => api.put(`/api/hospital/${hospitalId}`, payload),
  remove:   (hospitalId)           => api.delete(`/api/hospital/${hospitalId}`),

  // Departments — hospital role uses /me/departments
  getAllDepartments:  ()               => api.get('/api/hospital/me/departments'),
  getDepartmentById: (dId)            => api.get(`/api/hospital/me/departments/${dId}`),
  createDepartment:  (payload)        => api.post('/api/hospital/me/departments', payload),
  updateDepartment:  (dId, payload)   => api.put(`/api/hospital/me/departments/${dId}`, payload),
  removeDepartment:  (dId)            => api.delete(`/api/hospital/me/departments/${dId}`),
};

// ─── User  →  /api/user/* ─────────────────────────────────────────────────────
export const userApi = {
  getAll:  ()             => api.get('/api/user'),
  getById: (id)           => api.get(`/api/user/${id}`),
  create:  (payload)      => api.post('/api/user', payload),
  update:  (id, payload)  => api.put(`/api/user/${id}`, payload),
  remove:  (id)           => api.delete(`/api/user/${id}`),
};
