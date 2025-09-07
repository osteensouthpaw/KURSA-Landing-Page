import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Badge } from "./ui/badge";
import { Zap, Navigation, Target, Gauge, Users, Flame } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const disciplines = [
  {
    title: "Inline Skating",
    subtitle: "Master the fundamentals",
    description:
      "Build your foundation with proper technique, balance, and control. Perfect for beginners and essential for all advanced disciplines.",
    icon: Zap,
    color: "from-blue-500 to-blue-600",
    bgColor: "from-blue-50 to-blue-100",
    image:
      "https://images.unsplash.com/photo-1692911633301-e66deaf49910?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxpbmxpbmUlMjBza2F0aW5nJTIwc3BlZWQlMjBtb3Rpb258ZW58MXx8fHwxNzU3MDUxOTIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    level: "Beginner Friendly",
  },
  {
    title: "Street Skating",
    subtitle: "Navigate urban terrain with style",
    description:
      "Master the art of urban skating with jumps, grinds, and creative line selection through city obstacles and street features.",
    icon: Navigation,
    color: "from-purple-500 to-purple-600",
    bgColor: "from-purple-50 to-purple-100",
    image:
      "https://images.unsplash.com/photo-1591722135283-679191466e6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2F0ZWJvYXJkJTIwc3RyZWV0JTIwdXJiYW4lMjBzcG9ydHxlbnwxfHx8fDE3NTcwNTE5MjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    level: "Intermediate",
  },
  {
    title: "Slalom Skating",
    subtitle: "Precision and agility perfected",
    description:
      "Develop incredible precision and control as you weave through cones with style, creativity, and technical excellence.",
    icon: Target,
    color: "from-green-500 to-green-600",
    bgColor: "from-green-50 to-green-100",
    image:
      "https://images.unsplash.com/photo-1659303388049-5ad06c64c0d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2xsZXIlMjBza2F0aW5nJTIwYWN0aW9uJTIwc3BvcnR8ZW58MXx8fHwxNzU3MDUxOTIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    level: "Advanced",
  },
  {
    title: "Speed Skating",
    subtitle: "Push the limits of velocity",
    description:
      "Experience the thrill of racing as you build endurance, technique, and competitive spirit in high-speed skating disciplines.",
    icon: Gauge,
    color: "from-red-500 to-red-600",
    bgColor: "from-red-50 to-red-100",
    image:
      "https://images.unsplash.com/photo-1669817406063-bcbac9f214ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGVlZCUyMHNrYXRpbmclMjBjb21wZXRpdGlvbnxlbnwxfHx8fDE3NTcwNTE5MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    level: "Competitive",
  },
  {
    title: "Rollball",
    subtitle: "Team strategy meets skating skills",
    description:
      "Combine skating mastery with team tactics in this fast-paced sport that requires coordination, strategy, and athletic excellence.",
    icon: Users,
    color: "from-orange-500 to-orange-600",
    bgColor: "from-orange-50 to-orange-100",
    image:
      "https://images.unsplash.com/photo-1710301431051-ee6923af04aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwc3BvcnRzJTIwZ3JvdXAlMjBhdGhsZXRlc3xlbnwxfHx8fDE3NTY5OTIwOTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    level: "Team Sport",
  },
  {
    title: "Football Skating",
    subtitle: "NEW! The exciting fusion sport",
    description:
      "Experience the newest sensation taking Kenya by storm - football on wheels! Combining soccer skills with skating agility for an incredible new sport.",
    icon: Flame,
    color: "from-pink-500 to-pink-600",
    bgColor: "from-pink-50 to-pink-100",
    image:
      "https://images.unsplash.com/photo-1638569794984-d47b2983c1c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwc3R1ZGVudHMlMjBzcG9ydHN8ZW58MXx8fHwxNzU3MDUxOTIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    level: "NEW!",
    isNew: true,
  },
];

export function Disciplines() {
  return (
    <section id="disciplines" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="mb-4 bg-gradient-to-r from-purple-100 to-orange-100 text-purple-700 border-0">
            Our Disciplines
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Master Multiple Skating Disciplines
          </h2>
          <p className="text-lg text-gray-600">
            From fundamentals to advanced techniques, KURSA offers comprehensive
            training across six exciting skating disciplines. Find your passion
            and excel in the art of roller skating.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {disciplines.map((discipline, index) => {
            const Icon = discipline.icon;
            return (
              <Card
                key={index}
                className={`group cursor-pointer overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 bg-gradient-to-br ${discipline.bgColor}`}
              >
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={discipline.image}
                    alt={discipline.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${discipline.color} opacity-80`}
                  ></div>
                  <div className="absolute top-4 left-4">
                    <Badge
                      className={`${
                        discipline.isNew
                          ? "bg-pink-500 text-white animate-pulse"
                          : "bg-white/20 text-white"
                      } border-0`}
                    >
                      {discipline.level}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <div
                      className={`w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>

                <CardHeader className="pb-2">
                  <CardTitle className="text-xl text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300">
                    {discipline.title}
                  </CardTitle>
                  <CardDescription className="text-sm font-medium text-gray-600">
                    {discipline.subtitle}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {discipline.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Master Multiple Disciplines?
            </h3>
            <p className="text-gray-600 mb-6">
              Join KURSA and discover which skating discipline calls to you. Our
              experienced team will guide you from beginner to expert level.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg">
                Start Your Journey
              </button>
              <button className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-blue-500 hover:text-blue-600 transition-all duration-200">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
