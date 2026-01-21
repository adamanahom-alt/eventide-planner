import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

const BookingPage = () => {
  return (
    <div className="container mx-auto px-4 py-12">
        <Card className="max-w-3xl mx-auto">
            <CardHeader>
                <CardTitle>Book Your Free Consultation</CardTitle>
                <CardDescription>Fill out the form below, and one of our event specialists will get in touch with you shortly.</CardDescription>
            </CardHeader>
            <CardContent>
                <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" placeholder="Enter your full name" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" placeholder="Enter your email" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" placeholder="Enter your phone number" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="event-type">Type of Event</Label>
                        <Select>
                            <SelectTrigger>
                                <SelectValue placeholder="Select an event type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="wedding">Wedding</SelectItem>
                                <SelectItem value="corporate">Corporate Event</SelectItem>
                                <SelectItem value="social">Social Gathering</SelectItem>
                                <SelectItem value="virtual">Virtual/Hybrid Event</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="event-date">Estimated Event Date</Label>
                        <Input id="event-date" type="date" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="guest-count">Estimated Guest Count</Label>
                        <Input id="guest-count" type="number" placeholder="e.g., 150" />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                        <Label htmlFor="details">Additional Details</Label>
                        <Textarea id="details" placeholder="Tell us more about your event vision, budget, and any specific requirements." rows={5} />
                    </div>
                    <div className="md:col-span-2 text-right">
                        <Button type="submit">Submit Inquiry</Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    </div>
  );
};

export default BookingPage;
