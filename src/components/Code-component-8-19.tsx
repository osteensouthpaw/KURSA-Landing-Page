import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import {
  Calendar,
  MapPin,
  Clock,
  Users,
  Mountain,
  Gamepad2,
  Trophy,
  Camera,
  ArrowRight,
  Star,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const upcomingEvents = [
  {
    title: "Mount Longonot Hiking Adventure",
    date: "September 15, 2024",
    time: "6:00 AM - 4:00 PM",
    location: "Mount Longonot National Park",
    description:
      "Join us for an epic team bonding hike! Build friendships while enjoying Kenya's beautiful landscapes.",
    attendees: "25+ members",
    category: "Team Bonding",
    icon: Mountain,
    image:
      "https://images.unsplash.com/photo-1562166285-8815c8c06020?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwc3R1ZGVudHMlMjBoaWtpbmclMjBvdXRkb29yfGVufDF8fHx8MTc1NzEzOTkxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    color: "from-green-500 to-emerald-600",
    status: "Open Registration",
  },
  {
    title: "KURSA Gaming Tournament",
    date: "September 22, 2024",
    time: "2:00 PM - 8:00 PM",
    location: "University Computer Lab",
    description:
      "Friendly competition in FIFA, Mortal Kombat, and board games. Prizes for winners!",
    attendees: "30+ participants",
    category: "Competition",
    icon: Gamepad2,
    image:
      "https://images.unsplash.com/photo-1683739074347-6810e2aead67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxzcG9ydHMlMjBjb21wZXRpdGlvbiUyMGdhbWluZ3xlbnwxfHx8fDE3NTcxMzk5MTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    color: "from-purple-500 to-indigo-600",
    status: "Teams Forming",
  },
  {
    title: "Inter-University Skating Championship",
    date: "October 5, 2024",
    time: "9:00 AM - 5:00 PM",
    location: "Nairobi Sports Complex",
    description:
      "Represent KURSA in the biggest skating event of the year! Multiple disciplines, multiple chances to shine.",
    attendees: "15 competitors",
    category: "Competition",
    icon: Trophy,
    image:
      "https://images.unsplash.com/photo-1669817406063-bcbac9f214ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGVlZCUyMHNrYXRpbmclMjBjb21wZXRpdGlvbnxlbnwxfHx8fDE3NTcwNTE5MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    color: "from-yellow-500 to-orange-600",
    status: "Training Phase",
  },
  {
    title: "Team Photo Shoot & Documentary",
    date: "September 29, 2024",
    time: "10:00 AM - 3:00 PM",
    location: "Kisii University Campus",
    description:
      "Professional photos and filming for our team documentary. Showcase KURSA's journey and achievements!",
    attendees: "All members welcome",
    category: "Media",
    icon: Camera,
    image:
      "https://images.unsplash.com/photo-1535064677725-f061f409723c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2F0aW5nJTIwcGhvdG9ncmFwaHklMjBhY3Rpb258ZW58MXx8fHwxNzU3MTM5OTE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    color: "from-pink-500 to-rose-600",
    status: "All Welcome",
  },
];

export function UpcomingEvents() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="mb-4 bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 border-0">
            Upcoming Events
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            More Than Just Skating
          </h2>
          <p className="text-lg text-gray-600">
            KURSA is about building lifelong friendships through diverse
            activities. From adrenaline-filled hikes to competitive gaming
            tournaments, we create memories that last beyond university.
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {upcomingEvents.map((event, index) => {
            const Icon = event.icon;
            return (
              <Card
                key={index}
                className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white"
              >
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${event.color} opacity-80`}
                  ></div>

                  {/* Event Badge */}
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm">
                      {event.category}
                    </Badge>
                  </div>

                  {/* Status Badge */}
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-green-500 text-white border-0 animate-pulse">
                      {event.status}
                    </Badge>
                  </div>

                  {/* Icon */}
                  <div className="absolute bottom-4 left-4">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>

                <CardHeader className="pb-2">
                  <CardTitle className="text-xl group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300">
                    {event.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600">
                    {event.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-3">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4 text-blue-500" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4 text-purple-500" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 text-green-500" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Users className="w-4 h-4 text-orange-500" />
                    <span>{event.attendees}</span>
                  </div>

                  <div className="pt-4">
                    <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white transform hover:scale-105 transition-all duration-200">
                      Join This Event
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Additional Events Preview */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 text-white">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Star className="w-6 h-6 text-yellow-300" />
                <h3 className="text-2xl font-bold">Coming Soon</h3>
              </div>
              <div className="space-y-4">
                <div className="bg-white/10 rounded-lg p-4">
                  <h4 className="font-bold mb-2">Annual KURSA Awards Night</h4>
                  <p className="text-indigo-100 text-sm">
                    Celebrate achievements, recognize outstanding members, and
                    enjoy a night of food, music, and skating videos.
                  </p>
                  <div className="text-xs text-indigo-200 mt-2">
                    📅 November 2024
                  </div>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <h4 className="font-bold mb-2">Beginner Skills Workshop</h4>
                  <p className="text-indigo-100 text-sm">
                    Intensive weekend workshop for new members to fast-track
                    their skating fundamentals.
                  </p>
                  <div className="text-xs text-indigo-200 mt-2">
                    📅 October 2024
                  </div>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <h4 className="font-bold mb-2">Community Outreach Program</h4>
                  <p className="text-indigo-100 text-sm">
                    Teaching roller skating to local schools and communities -
                    spreading the joy of skating!
                  </p>
                  <div className="text-xs text-indigo-200 mt-2">
                    📅 December 2024
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center lg:text-left">
              <h4 className="text-xl font-bold mb-4">Never Miss an Event</h4>
              <p className="text-indigo-100 mb-6 text-sm">
                Stay updated with all KURSA activities, from training sessions
                to social events. Join our WhatsApp group for instant
                notifications and event reminders.
              </p>
              <div className="space-y-3">
                <Button
                  size="lg"
                  className="w-full lg:w-auto bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg transform hover:scale-105 transition-all duration-200"
                >
                  Join WhatsApp Group
                </Button>
                <div className="text-xs text-indigo-200">
                  Get exclusive access to event updates, training schedules, and
                  team announcements
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
