import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';

const Header = () => {
  const navLinks = [
    { title: 'Home', href: '/' },
    { title: 'Services', href: '/services' },
    { title: 'Portfolio', href: '/portfolio' },
    { title: 'Pricing', href: '/pricing' },
    { title: 'Vendors', href: '/vendors' },
    { title: 'Timeline', href: '/timeline' },
    { title: 'Testimonials', href: '/testimonials' },
    { title: 'Booking', href: '/booking' },
  ];

  return (
    <header className="flex items-center justify-between px-4 lg:px-6 h-16 bg-white dark:bg-gray-900 shadow-md">
      <Link to="/" className="flex items-center justify-center">
        <span className="text-xl font-bold">Asante Events</span>
      </Link>
      <nav className="hidden lg:flex gap-4 sm:gap-6">
        {navLinks.map((link) => (
          <Link key={link.title} to={link.href} className="text-sm font-medium hover:underline underline-offset-4">
            {link.title}
          </Link>
        ))}
      </nav>
      <div className="hidden lg:block">
          <Button asChild><Link to="/client-portal">Client Portal</Link></Button>
      </div>
      <Sheet>
        <SheetTrigger asChild className="lg:hidden">
          <Button variant="outline" size="icon">
            <Menu className="h-6 w-6" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="right">
          <div className="grid gap-4 p-4">
            {navLinks.map((link) => (
              <Link key={link.title} to={link.href} className="text-lg font-medium">
                {link.title}
              </Link>
            ))}
            <Button asChild><Link to="/client-portal">Client Portal</Link></Button>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
};

export default Header;
