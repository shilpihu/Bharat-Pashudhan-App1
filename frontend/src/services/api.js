import axios from 'axios';

const BACKEND_URL = 'https://ai-crop-doctor-backend.onrender.com';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const uploadImage = async (file) => {
  const formData = new FormData();
  formData.append('image', file);
  
  try {
    const response = await axios.post(
      `${BACKEND_URL}/api/v1/predict/upload`,
      formData,
      {
        headers: {
          ...getAuthHeader(),
          'Content-Type': 'multipart/form-data'
        }
      }
    );
    return { success: true, data: response.data };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || 'Upload failed'
    };
  }
};

export const getPredictionHistory = async (userId) => {
  try {
    const response = await axios.get(
      `${BACKEND_URL}/api/v1/predict/history/${userId}`,
      { headers: getAuthHeader() }
    );
    return { success: true, data: response.data };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || 'Failed to fetch history'
    };
  }
};

export const getPredictionById = async (id) => {
  try {
    const response = await axios.get(
      `${BACKEND_URL}/api/v1/predict/${id}`,
      { headers: getAuthHeader() }
    );
    return { success: true, data: response.data };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || 'Failed to fetch prediction'
    };
  }
};

export const deletePrediction = async (id) => {
  try {
    await axios.delete(
      `${BACKEND_URL}/api/v1/predict/${id}`,
      { headers: getAuthHeader() }
    );
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || 'Failed to delete prediction'
    };
  }
};