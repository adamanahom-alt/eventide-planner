import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Mail } from 'lucide-react';

const HomePage = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1511795409834-ef04bbd51622?q=80&w=2070&auto=format&fit=crop')" }}>
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center text-white">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">Your Vision, Our Expertise</h1>
              <p className="mx-auto max-w-[700px] text-lg md:text-xl">Crafting unforgettable events with a touch of African elegance.</p>
              <Button>Book a Consultation</Button>
            </div>
          </div>
        </section>

        <section id="services" className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter text-center sm:text-4xl md:text-5xl mb-12">Our Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Corporate Events</CardTitle>
                  <CardDescription>From conferences to galas, we deliver professional and polished events that reflect your brand's prestige.</CardDescription>
                </CardHeader>
                <CardContent>
                  <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop" alt="Corporate Event" className="rounded-lg" />
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Weddings</CardTitle>
                  <CardDescription>Creating magical and timeless weddings with a personalized touch. Let us handle the details of your special day.</CardDescription>
                </CardHeader>
                <CardContent>
                  <img src="https://images.unsplash.com/photo-1523438885209-e6b5334c0fb5?q=80&w=2070&auto=format&fit=crop" alt="Wedding" className="rounded-lg" />
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Social Gatherings</CardTitle>
                  <CardDescription>Birthdays, anniversaries, and celebrations of all kinds. We bring the fun and flair to any party.</CardDescription>
                </CardHeader>
                <CardContent>
                  <img src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2070&auto=format&fit=crop" alt="Social Gathering" className="rounded-lg" />
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section id="portfolio" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter text-center sm:text-4xl md:text-5xl mb-12">Event Gallery</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <img src="https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=2070&auto=format&fit=crop" alt="Gallery Image 1" className="rounded-lg object-cover w-full aspect-square" />
                <img src="https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2070&auto=format&fit=crop" alt="Gallery Image 2" className="rounded-lg object-cover w-full aspect-square" />
                <img src="https://images.unsplash.com/photo-1505236858219-8359eb29e329?q=80&w=1962&auto=format&fit=crop" alt="Gallery Image 3" className="rounded-lg object-cover w-full aspect-square" />
                <img src="https://images.unsplash.com/photo-1540555211869-731374a555de?q=80&w=2070&auto=format&fit=crop" alt="Gallery Image 4" className="rounded-lg object-cover w-full aspect-square" />
            </div>
          </div>
        </section>

        <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter text-center sm:text-4xl md:text-5xl mb-12">What Our Clients Say</h2>
            <Carousel className="w-full max-w-4xl mx-auto">
              <CarouselContent>
                <CarouselItem>
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                      <p className="text-lg mb-4">"The best event planners we've ever worked with. Professional, creative, and absolutely flawless execution."</p>
                      <p className="font-bold">- Aisha Bello, CEO of Bello Corp</p>
                    </CardContent>
                  </Card>
                </CarouselItem>
                <CarouselItem>
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                      <p className="text-lg mb-4">"Our wedding was a dream come true, all thanks to the amazing team at Asante Events. Every detail was perfect."</p>
                      <p className="font-bold">- Mr. & Mrs. Mensah</p>
                    </CardContent>
                  </Card>
                </CarouselItem>
                <CarouselItem>
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                      <p className="text-lg mb-4">"They transformed our annual conference into an unforgettable experience. Attendance and engagement were higher than ever."</p>
                      <p className="font-bold">- Samira Adewale, Tech-Innovate</p>
                    </CardContent>
                  </Card>
                </CarouselItem>
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        </section>
      </main>
    </div>
  );
};

export default HomePage;
