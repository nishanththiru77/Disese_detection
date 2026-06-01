import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    const message = error.response?.data?.detail || error.message || 'An error occurred';
    return Promise.reject({
      status: error.response?.status,
      message,
    });
  }
);

export const predictDisease = async (file) => {
  try {
    const formData = new FormData();
    formData.append('file', file);

    const response = await axios.post(`${API_BASE_URL}/predict`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      timeout: 30000,
    });

    return response.data;
  } catch (error) {
    const message = error.response?.data?.detail || error.message || 'Prediction failed';
    throw {
      status: error.response?.status,
      message,
    };
  }
};

export const getHealthStatus = async () => {
  try {
    return await apiClient.get('/');
  } catch (error) {
    throw error;
  }
};

export const getClasses = async () => {
  try {
    return await apiClient.get('/classes');
  } catch (error) {
    throw error;
  }
};

export const getRecommendations = async () => {
  try {
    return await apiClient.get('/recommendations');
  } catch (error) {
    throw error;
  }
};

export default apiClient;
