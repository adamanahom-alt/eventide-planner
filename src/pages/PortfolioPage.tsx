const portfolioImages = [
    { src: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=2070&auto=format&fit=crop', category: 'Weddings' },
    { src: 'https://images.unsplash.com/photo-1561489396-888724a1543d?q=80&w=2070&auto=format&fit=crop', category: 'Corporate' },
    { src: 'https://images.unsplash.com/photo-1516224124899-61245c36819a?q=80&w=2070&auto=format&fit=crop', category: 'Social' },
    { src: 'https://images.unsplash.com/photo-1558005530-a7958896556d?q=80&w=2070&auto=format&fit=crop', category: 'Weddings' },
    { src: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=2070&auto=format&fit=crop', category: 'Corporate' },
    { src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop', category: 'Social' },
    { src: 'https://images.unsplash.com/photo-1596496057823-5a04c1805494?q=80&w=1974&auto=format&fit=crop', category: 'Weddings' },
    { src: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1974&auto=format&fit=crop', category: 'Corporate' },
];

const PortfolioPage = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-12">Our Portfolio</h1>
      <div className="columns-2 md:columns-3 lg:columns-4 gap-4">
        {portfolioImages.map((image, index) => (
          <img key={index} className="mb-4 rounded-lg break-inside-avoid" src={image.src} alt={`Portfolio ${index + 1}`} />
        ))}
      </div>
    </div>
  );
};

export default PortfolioPage;
