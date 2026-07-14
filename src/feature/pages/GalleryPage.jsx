import { useGallery } from '../hooks/useGallery';
import ImageCard from '../compunent/ImageCard';

const GalleryPage = () => {
  // Hook se functions aur states nikaal lein
  const { images, loading, error, loadImages } = useGallery();

  return (
    <div className='bg-black h-screen p-4 overflow-auto text-white'>
      <button
        onClick={loadImages}
        disabled={loading}
        className='bg-green-300 text-black px-5 py-2 m-7 active:scale-95 rounded-full disabled:opacity-50'
      >
        {loading ? 'Loading...' : 'Get Data'}
      </button>

      {error && <p className="text-red-500">{error}</p>}

      <div className='flex flex-wrap gap-4'>
        {images.map((img) => (
          // Component ko call kiya aur har image ka data loop mein bhej diya
          <ImageCard key={img.id} image={img} /> 
        ))}
      </div>
    </div>
  );
};

export default GalleryPage;