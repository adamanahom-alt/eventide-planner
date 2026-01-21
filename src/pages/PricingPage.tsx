import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';

const PricingPage = () => {
  const [eventType, setEventType] = useState('wedding');
  const [guests, setGuests] = useState(100);
  const [services, setServices] = useState({ venue: false, catering: false, decor: false, entertainment: false });
  const [estimate, setEstimate] = useState(0);

  const calculateEstimate = () => {
    let baseCost = 0;
    switch (eventType) {
      case 'wedding': baseCost = 5000; break;
      case 'corporate': baseCost = 3000; break;
      case 'social': baseCost = 2000; break;
      default: baseCost = 1500;
    }

    let guestCost = guests * 50;

    let servicesCost = 0;
    if (services.venue) servicesCost += 2000;
    if (services.catering) servicesCost += guests * 75;
    if (services.decor) servicesCost += 1500;
    if (services.entertainment) servicesCost += 1000;

    setEstimate(baseCost + guestCost + servicesCost);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-12">Pricing Calculator</h1>
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle>Estimate Your Event Cost</CardTitle>
          <CardDescription>Use our calculator to get a rough estimate for your event. Prices are indicative.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="event-type">Event Type</Label>
              <Select value={eventType} onValueChange={setEventType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select an event type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="wedding">Wedding</SelectItem>
                  <SelectItem value="corporate">Corporate Event</SelectItem>
                  <SelectItem value="social">Social Gathering</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Number of Guests: {guests}</Label>
              <Slider defaultValue={[100]} min={20} max={500} step={10} onValueChange={(value) => setGuests(value[0])} />
            </div>
            <div className="space-y-4">
                <Label>Additional Services</Label>
                <div className="flex items-center space-x-2">
                    <Checkbox id="venue" onCheckedChange={(checked) => setServices(s => ({...s, venue: !!checked}))} />
                    <Label htmlFor="venue">Venue Selection & Management</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <Checkbox id="catering" onCheckedChange={(checked) => setServices(s => ({...s, catering: !!checked}))} />
                    <Label htmlFor="catering">Catering Services</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <Checkbox id="decor" onCheckedChange={(checked) => setServices(s => ({...s, decor: !!checked}))} />
                    <Label htmlFor="decor">Decoration & Styling</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <Checkbox id="entertainment" onCheckedChange={(checked) => setServices(s => ({...s, entertainment: !!checked}))} />
                    <Label htmlFor="entertainment">Entertainment Booking</Label>
                </div>
            </div>
             <Button onClick={calculateEstimate} className="w-full">Calculate Estimate</Button>
          </div>
          <div className="flex flex-col items-center justify-center p-8 bg-gray-100 dark:bg-gray-800 rounded-lg">
            <p className="text-lg text-gray-500 dark:text-gray-400">Estimated Cost</p>
            <p className="text-5xl font-bold">${estimate.toLocaleString()}</p>
            <p className="text-xs text-center mt-4 text-gray-500">This is a preliminary estimate. A detailed quote will be provided after consultation.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PricingPage;
