import { Badge } from "./ui/badge";
import { Star, Users, Trophy, Target } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="mb-4 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 border-0">
            About KURSA
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Pioneering Roller Skating Excellence in Kenya
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            The Kisii University Roller Skating Association (KURSA) stands as
            Kenya's premier university-based roller skating team. We're not just
            the best skaters around – we're pioneers building a thriving skating
            community and showcasing world-class talent in a sport that's rare
            and unique in our region.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Mission Card */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl text-center group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Our Mission
            </h3>
            <p className="text-gray-600">
              Pioneer roller skating in Kenya, build a thriving community, and
              showcase world-class skating talent through excellence and
              innovation.
            </p>
          </div>

          {/* Community Card */}
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl text-center group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Welcoming Community
            </h3>
            <p className="text-gray-600">
              Join a tight-knit family of passionate athletes where beginners
              are welcomed and champions are made through mutual support and
              encouragement.
            </p>
          </div>

          {/* Excellence Card */}
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-8 rounded-2xl text-center group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <Trophy className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Pursuit of Excellence
            </h3>
            <p className="text-gray-600">
              We maintain the highest standards of skating excellence while
              fostering an environment where every member can reach their full
              potential.
            </p>
          </div>
        </div>

        {/* Highlight Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white text-center">
          <div className="flex justify-center mb-4">
            <Star className="w-8 h-8 text-yellow-300 mx-1" />
            <Star className="w-8 h-8 text-yellow-300 mx-1" />
            <Star className="w-8 h-8 text-yellow-300 mx-1" />
            <Star className="w-8 h-8 text-yellow-300 mx-1" />
            <Star className="w-8 h-8 text-yellow-300 mx-1" />
          </div>
          <h3 className="text-2xl font-bold mb-4">Why KURSA is Special</h3>
          <p className="text-blue-100 max-w-2xl mx-auto">
            In a region where roller skating is rare and unique, KURSA has
            established itself as the definitive leader. We combine technical
            excellence with an inclusive community spirit, making us not just
            the best skaters around, but also the most welcoming team for
            newcomers to the sport.
          </p>
        </div>
      </div>
    </section>
  );
}
