import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  withCredentials: true,
});

// Auth APIs
export const login = (credentials) => {
  return api.post('/auth/login', credentials);
};

export const register = (userData) => {
  return api.post('/auth/register', userData);
};

export const logout = () => {
  return api.post('/auth/logout');
};

// Notes APIs
export const getNotes = () => {
  return api.get('/notes');
};

export const createNote = (noteData) => {
  return api.post('/notes/create-note', noteData);
};

export const updateNote = (id, noteData) => {
  return api.put(`/notes/${id}`, noteData);
};

export const deleteNote = (id) => {
  return api.delete(`/notes/${id}`);
};

export default api;