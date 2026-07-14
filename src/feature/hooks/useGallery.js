import { useState } from 'react';
import { fetchGalleryImages } from '../services/galleryService';

export const useGallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadImages = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchGalleryImages();
      setImages(data);
    } catch (err) {
      setError(err || "Failed to load images");
    } finally {
      setLoading(false);
    }
  };

  return { images, loading, error, loadImages };
};