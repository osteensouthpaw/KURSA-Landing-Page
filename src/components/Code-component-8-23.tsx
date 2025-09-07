import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import {
  Play,
  Download,
  Share2,
  Eye,
  Camera,
  Video,
  Trophy,
  Users,
  ArrowRight,
  Instagram,
  Facebook,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";

const mediaItems = [
  {
    type: "photo",
    title: "Speed Skating Championship",
    description:
      "Alex breaking university records at the regional championship",
    src: "https://images.unsplash.com/photo-1669817406063-bcbac9f214ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGVlZCUyMHNrYXRpbmclMjBjb21wZXRpdGlvbnxlbnwxfHx8fDE3NTcwNTE5MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Competition",
    date: "Aug 2024",
    views: "1.2k",
    featured: true,
  },
  {
    type: "photo",
    title: "Team Bonding Session",
    description: "Building friendships off the rink during our weekend retreat",
    src: "https://images.unsplash.com/photo-1663246544984-2730f63628b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHN0dWRlbnQlMjBsZWFkZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NTcxMzk5MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Team Spirit",
    date: "Aug 2024",
    views: "856",
  },
  {
    type: "video",
    title: "Slalom Training Highlights",
    description: "Advanced slalom techniques and precision training sessions",
    src: "https://images.unsplash.com/photo-1659303388049-5ad06c64c0d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2xsZXIlMjBza2F0aW5nJTIwYWN0aW9uJTIwc3BvcnR8ZW58MXx8fHwxNzU3MDUxOTIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Training",
    date: "Jul 2024",
    views: "2.1k",
    duration: "3:45",
  },
  {
    type: "photo",
    title: "New Members Welcome",
    description: "Celebrating our latest KURSA family additions",
    src: "https://images.unsplash.com/photo-1688658179600-8dd4b21cae90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxyb2xsZXIlMjBza2F0aW5nJTIwdGVhbSUyMGdyb3VwfGVufDF8fHx8MTc1NzEzOTkxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Team Spirit",
    date: "Sep 2024",
    views: "642",
  },
  {
    type: "photo",
    title: "Street Skating Adventure",
    description: "Urban skating session through Kisii town streets",
    src: "https://images.unsplash.com/photo-1535064677725-f061f409723c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2F0aW5nJTIwcGhvdG9ncmFwaHklMjBhY3Rpb258ZW58MXx8fHwxNzU3MTM5OTE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Street Skating",
    date: "Aug 2024",
    views: "934",
  },
  {
    type: "video",
    title: "Football Skating Demo",
    description:
      "Introducing Kenya's newest sport fusion - football on wheels!",
    src: "https://images.unsplash.com/photo-1638569794984-d47b2983c1c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHN1bml2ZXJzaXR5JTIwc3R1ZGVudHMlMjBzcG9ydHN8ZW58MXx8fHwxNzU3MDUxOTIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Innovation",
    date: "Sep 2024",
    views: "3.5k",
    duration: "5:12",
    featured: true,
  },
  {
    type: "photo",
    title: "Equipment Maintenance Workshop",
    description: "Learning proper skate care and maintenance techniques",
    src: "https://images.unsplash.com/photo-1650784854945-264d5b0b6b07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwbGVhZGVyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzU3MTM5OTExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Education",
    date: "Jul 2024",
    views: "445",
  },
  {
    type: "photo",
    title: "University Sports Day",
    description: "KURSA representation at annual university sports showcase",
    src: "https://images.unsplash.com/photo-1683739074347-6810e2aead67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxzcG9ydHMlMjBjb21wZXRpdGlvbiUyMGdhbWluZ3xlbnwxfHx8fDE3NTcxMzk5MTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "University",
    date: "Jun 2024",
    views: "1.8k",
  },
];

const categories = [
  "All",
  "Competition",
  "Training",
  "Team Spirit",
  "Innovation",
  "Education",
  "University",
];

export function MediaGallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [viewMode, setViewMode] = useState<"grid" | "featured">("grid");

  const filteredItems =
    activeCategory === "All"
      ? mediaItems
      : mediaItems.filter((item) => item.category === activeCategory);

  const featuredItems = mediaItems.filter((item) => item.featured);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="mb-4 bg-gradient-to-r from-pink-100 to-purple-100 text-pink-700 border-0">
            Media Gallery
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Capturing Our Journey
          </h2>
          <p className="text-lg text-gray-600">
            Every moment at KURSA tells a story. From training breakthroughs to
            championship victories, explore our latest photos and videos that
            showcase the spirit and excellence of our skating community.
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="text-center bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4">
            <Camera className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-blue-600">500+</div>
            <div className="text-sm text-blue-700">Photos</div>
          </div>
          <div className="text-center bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4">
            <Video className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-purple-600">50+</div>
            <div className="text-sm text-purple-700">Videos</div>
          </div>
          <div className="text-center bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4">
            <Trophy className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-green-600">25+</div>
            <div className="text-sm text-green-700">Competitions</div>
          </div>
          <div className="text-center bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-4">
            <Users className="w-8 h-8 text-orange-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-orange-600">1000+</div>
            <div className="text-sm text-orange-700">Memories</div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === category
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured Section */}
        {viewMode === "featured" && (
          <div className="mb-12">
            <h3 className="text-xl font-bold text-gray-900 mb-6">
              Featured Content
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredItems.map((item, index) => (
                <Card
                  key={index}
                  className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                >
                  <div className="relative h-64 overflow-hidden">
                    <ImageWithFallback
                      src={item.src}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

                    {/* Featured Badge */}
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-yellow-500 text-white border-0">
                        Featured
                      </Badge>
                    </div>

                    {/* Play Button for Videos */}
                    {item.type === "video" && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <Play className="w-8 h-8 text-white ml-1" />
                        </div>
                      </div>
                    )}

                    {/* Bottom Info */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <h4 className="text-white font-bold mb-1">
                        {item.title}
                      </h4>
                      <p className="text-white/80 text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Media Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {filteredItems.map((item, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300"></div>

                {/* Category Badge */}
                <div className="absolute top-2 left-2">
                  <Badge className="bg-black/50 text-white border-0 text-xs">
                    {item.category}
                  </Badge>
                </div>

                {/* Media Type Icon */}
                <div className="absolute top-2 right-2">
                  {item.type === "video" ? (
                    <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                      <Video className="w-4 h-4 text-white" />
                    </div>
                  ) : (
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <Camera className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>

                {/* Hover Actions */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex space-x-2">
                    <button className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                      <Eye className="w-5 h-5 text-white" />
                    </button>
                    <button className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                      <Download className="w-5 h-5 text-white" />
                    </button>
                    <button className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                      <Share2 className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </div>

                {/* Video Duration */}
                {item.duration && (
                  <div className="absolute bottom-2 right-2">
                    <Badge className="bg-black/70 text-white border-0 text-xs">
                      {item.duration}
                    </Badge>
                  </div>
                )}
              </div>

              <CardContent className="p-3">
                <h4 className="font-medium text-gray-900 text-sm mb-1 line-clamp-1">
                  {item.title}
                </h4>
                <p className="text-gray-600 text-xs mb-2 line-clamp-2">
                  {item.description}
                </p>
                <div className="flex justify-between items-center text-xs text-gray-500">
                  <span>{item.date}</span>
                  <div className="flex items-center space-x-1">
                    <Eye className="w-3 h-3" />
                    <span>{item.views}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Social Media Integration */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Follow Our Journey</h3>
          <p className="text-purple-100 mb-8 max-w-2xl mx-auto">
            Stay updated with our latest photos, videos, and behind-the-scenes
            content. Follow KURSA on social media for daily updates and
            exclusive content!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              <Instagram className="w-5 h-5 mr-2" />
              Follow on Instagram
            </Button>
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              <Facebook className="w-5 h-5 mr-2" />
              Like on Facebook
            </Button>
          </div>

          <div className="mt-8 pt-6 border-t border-white/20">
            <div className="flex flex-wrap justify-center gap-4 text-sm text-purple-200">
              <span className="flex items-center">
                <Camera className="w-4 h-4 mr-1" />
                Daily Training Photos
              </span>
              <span className="flex items-center">
                <Video className="w-4 h-4 mr-1" />
                Technique Videos
              </span>
              <span className="flex items-center">
                <Trophy className="w-4 h-4 mr-1" />
                Competition Highlights
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
