import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const testimonials = [
  {
    name: 'Amina & Kwame',
    avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
    testimonial: 'Asante Events turned our wedding dreams into reality. Their attention to detail and creative flair are unmatched. We couldn\'t have asked for a more perfect day.',
    event: 'Wedding Celebration',
  },
  {
    name: 'Chinedu Okoro',
    avatar: 'https://randomuser.me/api/portraits/men/41.jpg',
    testimonial: 'The corporate gala was a massive success, thanks to their impeccable planning and execution. Our stakeholders were thoroughly impressed. Highly recommended!',
    event: 'Annual Corporate Gala',
  },
  {
    name: 'Fatima Al-Hassan',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    testimonial: 'Planning my 50th birthday bash with them was a breeze. They handled everything with such professionalism and grace, allowing me to enjoy my special day stress-free.',
    event: '50th Birthday Celebration',
  },
   {
    name: 'The Adebayo Family',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    testimonial: 'Our family reunion was a hit! Asante Events managed to create a warm and engaging atmosphere for all ages. The memories made will be cherished for years to come.',
    event: 'Family Reunion',
  },
];

const TestimonialsPage = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-12">Client Testimonials</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {testimonials.map((testimonial) => (
          <Card key={testimonial.name}>
            <CardContent className="p-6">
              <div className="flex items-center mb-4">
                <Avatar className="h-12 w-12 mr-4">
                  <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                  <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-bold">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.event}</p>
                </div>
              </div>
              <p className="text-gray-600">{testimonial.testimonial}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TestimonialsPage;
