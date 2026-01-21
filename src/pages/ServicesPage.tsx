import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const services = [
    {
        title: 'Full-Service Wedding Planning',
        description: 'From venue selection to post-event breakdown, we handle every detail to create your dream wedding. Enjoy a stress-free experience while we bring your vision to life.',
        image: 'https://images.unsplash.com/photo-1597158292830-558343f22f77?q=80&w=2070&auto=format&fit=crop',
    },
    {
        title: 'Corporate Event Management',
        description: 'We design and execute flawless corporate events, including conferences, product launches, and team-building retreats that align with your brand goals.',
        image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2012&auto=format&fit=crop',
    },
    {
        title: 'Private Party & Celebration Planning',
        description: 'Birthdays, anniversaries, or any special occasion. We create memorable parties with creative themes, entertainment, and seamless coordination.',
        image: 'https://images.unsplash.com/photo-1522158637959-30385a09e0da?q=80&w=2070&auto=format&fit=crop',
    },
    {
        title: 'Virtual & Hybrid Events',
        description: 'Engage your audience wherever they are. We produce high-quality virtual and hybrid events with professional streaming and interactive features.',
        image: 'https://images.unsplash.com/photo-1588246548539-3a1f8b3c3165?q=80&w=2070&auto=format&fit=crop',
    },
];

const ServicesPage = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-12">Our Services</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {services.map((service) => (
          <Card key={service.title} className="overflow-hidden">
            <img src={service.image} alt={service.title} className="w-full h-64 object-cover" />
            <CardHeader>
              <CardTitle>{service.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{service.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ServicesPage;
