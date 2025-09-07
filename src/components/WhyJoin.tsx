import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  GraduationCap,
  Users,
  Trophy,
  Heart,
  Dumbbell,
  Shield,
  Star,
  ArrowRight,
} from "lucide-react";

const benefits = [
  {
    icon: GraduationCap,
    title: "Learn from the Best",
    description:
      "Train with experienced, top-tier skaters who have mastered multiple disciplines and compete at the highest levels.",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Star,
    title: "Pioneer a Movement",
    description:
      "Be part of the pioneering sports movement that's establishing roller skating culture in Kenya and East Africa.",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: Shield,
    title: "Master Multiple Skills",
    description:
      "Develop expertise across six different skating disciplines, from basic inline to advanced speed skating and team sports.",
    color: "from-green-500 to-green-600",
  },
  {
    icon: Dumbbell,
    title: "Build Confidence & Fitness",
    description:
      "Improve your physical fitness, coordination, and self-confidence while having fun and challenging yourself daily.",
    color: "from-red-500 to-red-600",
  },
  {
    icon: Users,
    title: "Join a Tight-Knit Community",
    description:
      "Become part of a passionate family of athletes who support each other and create lifelong friendships.",
    color: "from-orange-500 to-orange-600",
  },
  {
    icon: Trophy,
    title: "Represent Your University",
    description:
      "Compete in tournaments, represent Kisii University with pride, and showcase your skills on a larger stage.",
    color: "from-pink-500 to-pink-600",
  },
];

export function WhyJoin() {
  return (
    <section id="join" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="mb-4 bg-gradient-to-r from-green-100 to-blue-100 text-green-700 border-0">
            Why Choose KURSA
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Transform Your Life Through Skating
          </h2>
          <p className="text-lg text-gray-600">
            KURSA offers more than just skating lessons – we provide a complete
            transformation experience that builds champions, creates
            friendships, and pioneers a sport in Kenya.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="group bg-gray-50 rounded-2xl p-6 hover:bg-white hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${benefit.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Additional Benefits Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 lg:p-12 text-white">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold mb-6">
                More Than Just Skating
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-blue-100">
                    <span className="text-white font-medium">
                      Quality Equipment Guidance:
                    </span>{" "}
                    Get expert advice on selecting and maintaining the best
                    skating equipment for your discipline and budget.
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-blue-100">
                    <span className="text-white font-medium">
                      Flexible Training:
                    </span>{" "}
                    Choose your commitment level with options for casual
                    participation or competitive training paths.
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-blue-100">
                    <span className="text-white font-medium">
                      Progressive Learning:
                    </span>{" "}
                    Follow a structured progression path from beginner
                    fundamentals to advanced competitive techniques.
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-blue-100">
                    <span className="text-white font-medium">
                      Equipment Access:
                    </span>{" "}
                    Benefit from equipment rental and borrowing programs to get
                    started without major upfront investment.
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center lg:text-left">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6">
                <div className="flex items-center justify-center lg:justify-start space-x-4 mb-4">
                  <Heart className="w-8 h-8 text-red-300" />
                  <span className="text-xl font-bold">Community First</span>
                </div>
                <p className="text-blue-100 text-sm">
                  At KURSA, we believe that the best athletes are created in
                  supportive communities. Every member, from beginner to
                  champion, contributes to our collective success.
                </p>
              </div>

              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50 shadow-lg transform hover:scale-105 transition-all duration-200 w-full lg:w-auto"
              >
                Join Our Community
                <ArrowRight size={20} className="ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
