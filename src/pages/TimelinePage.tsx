import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const timelinePhases = [
    { title: 'Phase 1: Vision & Consultation', duration: '1-2 Weeks', description: 'We start with a deep dive into your vision, goals, and budget. This phase includes initial consultation, brainstorming, and mood board creation.' },
    { title: 'Phase 2: Planning & Vendor Selection', duration: '3-6 Weeks', description: 'We move on to booking the perfect venue, selecting trusted vendors (catering, photography, etc.), and creating a detailed event blueprint.' },
    { title: 'Phase 3: Design & Details', duration: '4-8 Weeks', description: 'This is where the magic happens. We finalize the event design, from floral arrangements to lighting, and coordinate all logistical details.' },
    { title: 'Phase 4: Coordination & Confirmation', duration: '2-4 Weeks', description: 'We confirm all arrangements with vendors, create a detailed timeline for the event day, and manage all guest communications.' },
    { title: 'Phase 5: Event Execution', duration: 'Event Day', description: 'Our team is on-site to manage every aspect of your event, ensuring a seamless and unforgettable experience for you and your guests.' },
    { title: 'Phase 6: Post-Event Wrap-Up', duration: '1 Week', description: 'We handle the final payments to vendors, conduct a post-event analysis, and gather your valuable feedback to ensure complete satisfaction.' },
];

const TimelinePage = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-12">Our Event Planning Timeline</h1>
      <div className="relative">
        <div className="absolute left-1/2 h-full w-0.5 bg-gray-300 hidden md:block"></div>
        {timelinePhases.map((phase, index) => (
          <div key={phase.title} className="mb-8 flex justify-between items-center w-full">
            <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
                <Card className={`${index % 2 === 0 ? 'md:ml-auto' : 'md:mr-auto'}`}>
                    <CardHeader>
                        <CardTitle>{phase.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="font-bold text-indigo-600 mb-2">{phase.duration}</p>
                        <p>{phase.description}</p>
                    </CardContent>
                </Card>
            </div>
             <div className="hidden md:flex w-10 h-10 bg-indigo-600 rounded-full items-center justify-center text-white font-bold z-10">{index + 1}</div>
             <div className="hidden md:block w-5/12"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TimelinePage;
