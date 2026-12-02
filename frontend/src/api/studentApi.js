import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080',
  headers: { 'Content-Type': 'application/json' },
});

export const getAllStudents  = ()           => api.get('/students');
export const getStudentById  = (id)         => api.get(`/students/${id}`);
export const createStudent   = (data)       => api.post('/students', data);
export const updateStudent   = (id, data)   => api.put(`/students/${id}`, data);
export const softDelete      = (id)         => api.patch(`/students/${id}/soft-delete`);
export const hardDelete      = (id)         => api.delete(`/students/${id}`);
