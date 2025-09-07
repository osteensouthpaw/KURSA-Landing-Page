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
  MessageCircle,
  Calendar,
  Users,
  CheckCircle,
  ArrowRight,
  Clock,
  MapPin,
  Smartphone,
} from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Reach Out",
    description:
      "Contact us via WhatsApp, social media, or attend one of our practice sessions to express your interest.",
    icon: MessageCircle,
    color: "from-blue-500 to-blue-600",
  },
  {
    step: "02",
    title: "Attend Practice",
    description:
      "Join us for a trial practice session to experience our training style and meet the team.",
    icon: Calendar,
    color: "from-purple-500 to-purple-600",
  },
  {
    step: "03",
    title: "Start Training",
    description:
      "Begin your skating journey with our beginner-friendly program designed to build confidence and skills.",
    icon: Users,
    color: "from-green-500 to-green-600",
  },
  {
    step: "04",
    title: "Become a Champion",
    description:
      "Progress through our structured training program and join competitions representing KURSA and Kisii University.",
    icon: CheckCircle,
    color: "from-orange-500 to-orange-600",
  },
];

export function GettingStarted() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="mb-4 bg-gradient-to-r from-orange-100 to-red-100 text-orange-700 border-0">
            Getting Started
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            New to Skating? No Problem!
          </h2>
          <p className="text-lg text-gray-600">
            KURSA welcomes skaters of all levels. Our beginner-friendly approach
            and supportive community make it easy to start your skating journey,
            regardless of your experience.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-gray-300 to-gray-200 transform translate-x-4 -translate-y-1/2 z-0"></div>
                )}

                <Card className="relative z-10 bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group">
                  <CardHeader className="text-center pb-2">
                    <div
                      className={`w-16 h-16 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-2xl font-bold text-gray-400 mb-2">
                      {step.step}
                    </div>
                    <CardTitle className="text-lg group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300">
                      {step.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-sm text-center leading-relaxed">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>

        {/* Practice Information */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Schedule Card */}
          <Card className="bg-white border-0 shadow-lg">
            <CardHeader>
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <CardTitle className="text-xl">Practice Schedule</CardTitle>
              </div>
              <CardDescription>
                Join us for regular training sessions throughout the week
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="font-medium text-gray-900">Weekdays</span>
                <span className="text-gray-600">5:00 PM - 7:00 PM</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="font-medium text-gray-900">Saturdays</span>
                <span className="text-gray-600">9:00 AM - 12:00 PM</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="font-medium text-gray-900">Sundays</span>
                <span className="text-gray-600">2:00 PM - 5:00 PM</span>
              </div>
              <div className="bg-blue-50 rounded-lg p-3 mt-4">
                <p className="text-sm text-blue-700">
                  <strong>Beginner Sessions:</strong> Tuesdays & Thursdays 4:00
                  PM - 5:00 PM
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Location & Contact Card */}
          <Card className="bg-white border-0 shadow-lg">
            <CardHeader>
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <CardTitle className="text-xl">Practice Venues</CardTitle>
              </div>
              <CardDescription>
                Multiple locations for different training needs
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div>
                  <div className="font-medium text-gray-900">
                    Main Training Ground
                  </div>
                  <div className="text-sm text-gray-600">
                    Kisii University Sports Complex
                  </div>
                </div>
                <div>
                  <div className="font-medium text-gray-900">
                    Street Training
                  </div>
                  <div className="text-sm text-gray-600">
                    University Parking Lots & Paths
                  </div>
                </div>
                <div>
                  <div className="font-medium text-gray-900">
                    Competition Prep
                  </div>
                  <div className="text-sm text-gray-600">
                    Local Sports Centers
                  </div>
                </div>
              </div>

              <div className="bg-green-50 rounded-lg p-3 mt-4">
                <p className="text-sm text-green-700">
                  <strong>Equipment Available:</strong> We have rental skates
                  and safety gear for beginners!
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contact CTAs */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">
            Ready to Start Your Skating Journey?
          </h3>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Don't wait! Join KURSA today and become part of Kenya's most
            exciting roller skating community. Whether you're a complete
            beginner or experienced skater, we have a place for you.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-white text-blue-600 hover:bg-blue-50 shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              <Smartphone className="w-5 h-5 mr-2" />
              WhatsApp Us
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-blue-600 shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Attend Practice Session
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>

          <div className="mt-8 pt-6 border-t border-white/20">
            <p className="text-sm text-blue-200">
              Questions? Email us at kursa@kisii.ac.ke or find us on social
              media @KursaSkating
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
