import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const vendors = [
    { name: 'Zuri Floral Design', service: 'Floristry', image: 'https://images.unsplash.com/photo-1579622538335-a7a82898a237?q=80&w=1935&auto=format&fit=crop' },
    { name: 'Kelechi Premier Catering', service: 'Catering', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1974&auto=format&fit=crop' },
    { name: 'Adewale Studios', service: 'Photography & Videography', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1964&auto=format&fit=crop' },
    { name: 'Sankofa Sounds', service: 'DJ & Entertainment', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1974&auto=format&fit=crop' },
    { name: 'Imani Venue Experts', service: 'Venue Sourcing', image: 'https://images.unsplash.com/photo-1487193241682-f2d345a82a39?q=80&w=2070&auto=format&fit=crop' },
    { name: 'Jollof Joy Cakes', service: 'Bespoke Cakes', image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?q=80&w=1950&auto=format&fit=crop' },
];

const VendorsPage = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-12">Our Trusted Vendor Partners</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {vendors.map((vendor) => (
          <Card key={vendor.name} className="overflow-hidden">
            <img src={vendor.image} alt={vendor.name} className="w-full h-64 object-cover" />
            <CardHeader>
              <CardTitle>{vendor.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-semibold text-gray-700">{vendor.service}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default VendorsPage;
