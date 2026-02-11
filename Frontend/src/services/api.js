import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getPrices = async () => {
  const response = await api.get('/prices');
  return response.data.data;
};

export const getEvents = async () => {
  const response = await api.get('/events');
  return response.data.events;
};

export const getChangePoints = async () => {
  try {
    const response = await api.get('/changepoints');
    return response.data;
  } catch (error) {
    if (error.response?.status === 404) {
      return null; // model not run yet
    }
    throw error;
  }
};