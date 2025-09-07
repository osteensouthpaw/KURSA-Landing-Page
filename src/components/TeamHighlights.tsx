import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  Crown,
  Users,
  FileText,
  DollarSign,
  Quote,
  Heart,
  Star,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const teamLeaders = [
  {
    name: "Alex Kiprotich",
    role: "Captain",
    description:
      "Leading KURSA with 4+ years of skating experience and a passion for building champions.",
    icon: Crown,
    color: "from-yellow-500 to-orange-500",
    avatar:
      "https://images.unsplash.com/photo-1535064677725-f061f409723c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2F0aW5nJTIwcGhvdG9ncmFwaHklMjBhY3Rpb258ZW58MXx8fHwxNzU3MTM5OTE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    name: "Grace Moraa",
    role: "Assistant Captain",
    description:
      "Supporting team excellence and specializing in slalom and speed skating techniques.",
    icon: Users,
    color: "from-blue-500 to-purple-500",
    avatar:
      "https://images.unsplash.com/photo-1650784854945-264d5b0b6b07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwbGVhZGVyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzU3MTM5OTExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    name: "James Onditi",
    role: "Secretary",
    description:
      "Keeping our team organized and ensuring smooth communication across all activities.",
    icon: FileText,
    color: "from-green-500 to-teal-500",
    avatar:
      "https://images.unsplash.com/photo-1688658179600-8dd4b21cae90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2xsZXIlMjBza2F0aW5nJTIwdGVhbSUyMGdyb3VwfGVufDF8fHx8MTc1NzEzOTkxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    name: "Susan Nyaboke",
    role: "Treasurer",
    description:
      "Managing our resources and ensuring every member has access to quality equipment and training.",
    icon: DollarSign,
    color: "from-purple-500 to-pink-500",
    avatar:
      "https://images.unsplash.com/photo-1663246544984-2730f63628b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHN0dWRlbnQlMjBsZWFkZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NTcxMzk5MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

const testimonials = [
  {
    quote:
      "KURSA isn't just a team, it's a family. The support and encouragement here has transformed not just my skating, but my confidence in life.",
    author: "Mike Ochieng",
    role: "2nd Year Member",
    avatar: "MO",
  },
  {
    quote:
      "From struggling with basic inline skating to competing in slalom competitions - KURSA's training program is world-class.",
    author: "Faith Kemunto",
    role: "Speed Skating Specialist",
    avatar: "FK",
  },
  {
    quote:
      "The community spirit here is incredible. Everyone celebrates your victories and helps you through challenges. True champions are made here.",
    author: "Peter Momanyi",
    role: "Football Skating Pioneer",
    avatar: "PM",
  },
];

export function TeamHighlights() {
  return (
    <section id="team" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="mb-4 bg-gradient-to-r from-yellow-100 to-orange-100 text-yellow-700 border-0">
            Our Team
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Meet Our Champions
          </h2>
          <p className="text-lg text-gray-600">
            Behind every great team are exceptional leaders. Meet the passionate
            individuals who guide KURSA and create an environment where
            champions are made and friendships flourish.
          </p>
        </div>

        {/* Leadership Team */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {teamLeaders.map((leader, index) => {
            const Icon = leader.icon;
            return (
              <Card
                key={index}
                className="group bg-gray-50 border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 overflow-hidden"
              >
                <div className="relative">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${leader.color} opacity-90`}
                  ></div>
                  <div className="relative p-6 text-center text-white">
                    <div
                      className={`w-16 h-16 mx-auto mb-4 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="w-8 h-8" />
                    </div>
                    <Avatar className="w-20 h-20 mx-auto mb-4 border-4 border-white/30">
                      <AvatarImage src={leader.avatar} alt={leader.name} />
                      <AvatarFallback className="text-gray-700">
                        {leader.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <h3 className="text-xl font-bold mb-1">{leader.name}</h3>
                    <p className="text-white/80 text-sm font-medium mb-3">
                      {leader.role}
                    </p>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-gray-600 text-sm leading-relaxed text-center">
                    {leader.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Team Spirit Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 lg:p-12 text-white mb-16">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <Heart className="w-8 h-8 text-red-300 mx-2" />
              <Users className="w-8 h-8 text-blue-300 mx-2" />
              <Star className="w-8 h-8 text-yellow-300 mx-2" />
            </div>
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              More Than Just Skating - We're Family
            </h3>
            <p className="text-blue-100 max-w-2xl mx-auto">
              At KURSA, we believe that the strongest teams are built on genuine
              connections, mutual support, and shared dreams. Our team spirit
              goes beyond training sessions and competitions.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-3 h-3 bg-yellow-300 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-bold mb-2">Mentorship Culture</h4>
                  <p className="text-blue-100 text-sm">
                    Every new member is paired with an experienced skater who
                    provides personalized guidance and support.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-3 h-3 bg-green-300 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-bold mb-2">Celebration of Progress</h4>
                  <p className="text-blue-100 text-sm">
                    We celebrate every milestone, from first successful inline
                    skate to competition victories - every achievement matters.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-3 h-3 bg-pink-300 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-bold mb-2">Inclusive Environment</h4>
                  <p className="text-blue-100 text-sm">
                    Regardless of skill level, background, or experience, every
                    member is valued and supported in their skating journey.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1663246544984-2730f63628b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHN0dWRlbnQlMjBsZWFkZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NTcxMzk5MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="KURSA team bonding"
                className="rounded-2xl shadow-xl w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="text-center mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            What Our Members Say
          </h3>
          <p className="text-gray-600">Hear from the heart of our community</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-gray-50 border-0 shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <CardContent className="p-6">
                <Quote className="w-8 h-8 text-blue-400 mb-4 group-hover:text-purple-500 transition-colors duration-300" />
                <p className="text-gray-700 italic mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center space-x-3">
                  <Avatar>
                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white">
                      {testimonial.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium text-gray-900">
                      {testimonial.author}
                    </div>
                    <div className="text-sm text-gray-600">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
