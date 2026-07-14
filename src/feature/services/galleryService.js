import axios from 'axios';

export const fetchGalleryImages = async (page = 2, limit = 50) => {
  try {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${page}&limit=${limit}`);
    return response.data; // Yeh array return karega
  } catch (error) {
    throw error.response?.data || error.message;
  }
};