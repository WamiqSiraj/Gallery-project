const ImageCard = ({ image }) => {
  return (
    <div>
      <a href={image.url} target="_blank" rel="noreferrer">
        <div className='h-40'>
          <img 
            className='h-full w-full object-cover rounded-xl' 
            src={image.download_url} 
            alt={image.author} 
          />
        </div>
        <h2 className='font-bold text-lg text-white'>{image.author}</h2>
      </a>
    </div>
  );
};

export default ImageCard;