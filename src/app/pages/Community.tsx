import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Heart, MessageCircle, Share2, MoreVertical, PlusCircle } from "lucide-react";
import { useState } from "react";

export function Community() {
  const [newPost, setNewPost] = useState("");

  const posts = [
    {
      id: 1,
      author: "Sarah Johnson",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
      petName: "Buddy",
      timeAgo: "2 hours ago",
      content: "Buddy had an amazing day at the beach! 🏖️ He absolutely loves playing in the water. Any other beach-loving pups out there?",
      image: "https://images.unsplash.com/photo-1597595735637-05a49627ee29?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBwbGF5aW5nJTIwb3V0ZG9vcnxlbnwxfHx8fDE3NzM4MzE1Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      likes: 42,
      comments: 8,
    },
    {
      id: 2,
      author: "Mike Chen",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
      petName: "Whiskers",
      timeAgo: "5 hours ago",
      content: "Just adopted this beautiful kitten! Meet Whiskers 🐱 She's already stolen my heart. Any tips for first-time cat owners?",
      image: "https://images.unsplash.com/photo-1623420797910-c7c3498d74fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXRlJTIwcGV0JTIwY2F0JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzczOTQwNzUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      likes: 89,
      comments: 23,
    },
    {
      id: 3,
      author: "Emily Rodriguez",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
      petName: "Max",
      timeAgo: "1 day ago",
      content: "Max graduated from obedience training today! 🎓 So proud of my good boy. Hard work pays off!",
      image: "https://images.unsplash.com/photo-1719292606971-0916fc62f5b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGdvbGRlbiUyMHJldHJpZXZlciUyMGRvZ3xlbnwxfHx8fDE3NzM4Nzc4MDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      likes: 156,
      comments: 34,
    },
    {
      id: 4,
      author: "David Kim",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
      petName: "Luna & Stella",
      timeAgo: "2 days ago",
      content: "Taking both dogs to the vet for their annual checkup. They're not thrilled but health comes first! 🏥",
      image: "https://images.unsplash.com/photo-1770836037275-38b44e4b101f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZXRlcmluYXJpYW4lMjB3aXRoJTIwcGV0fGVufDF8fHx8MTc3Mzk0MDc1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      likes: 67,
      comments: 12,
    },
  ];

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Community</h1>
          <p className="text-gray-600">Connect with fellow pet owners and share your experiences</p>
        </div>

        {/* Create Post */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-violet-100 mb-6">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
              JD
            </div>
            <div className="flex-1">
              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="Share something about your pet..."
                rows={3}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none"
              ></textarea>
              <div className="flex items-center justify-between mt-3">
                <button className="flex items-center space-x-2 text-gray-600 hover:text-violet-600 transition-colors">
                  <PlusCircle className="w-5 h-5" />
                  <span className="text-sm font-medium">Add Photo</span>
                </button>
                <button className="px-6 py-2 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-all">
                  Post
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Posts Feed */}
        <div className="space-y-6">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-2xl shadow-sm border border-violet-100 overflow-hidden hover:shadow-lg transition-all"
            >
              {/* Post Header */}
              <div className="p-6 pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <ImageWithFallback
                      src={post.avatar}
                      alt={post.author}
                      className="w-12 h-12 rounded-full object-cover ring-2 ring-violet-100"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900">{post.author}</h3>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <span>{post.petName}</span>
                        <span>•</span>
                        <span>{post.timeAgo}</span>
                      </div>
                    </div>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600 transition-colors">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Post Content */}
              <div className="px-6 pb-4">
                <p className="text-gray-700 leading-relaxed">{post.content}</p>
              </div>

              {/* Post Image */}
              {post.image && (
                <div className="w-full">
                  <ImageWithFallback
                    src={post.image}
                    alt={`Post by ${post.author}`}
                    className="w-full h-96 object-cover"
                  />
                </div>
              )}

              {/* Post Actions */}
              <div className="p-6 pt-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1 text-sm text-gray-600">
                    <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                    <span>{post.likes} likes</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    {post.comments} comments
                  </div>
                </div>

                <div className="flex items-center space-x-2 pt-4 border-t border-gray-100">
                  <button className="flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl hover:bg-red-50 transition-all group">
                    <Heart className="w-5 h-5 text-gray-600 group-hover:text-red-500 transition-colors" />
                    <span className="text-sm font-medium text-gray-700 group-hover:text-red-500">
                      Like
                    </span>
                  </button>

                  <button className="flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl hover:bg-blue-50 transition-all group">
                    <MessageCircle className="w-5 h-5 text-gray-600 group-hover:text-blue-500 transition-colors" />
                    <span className="text-sm font-medium text-gray-700 group-hover:text-blue-500">
                      Comment
                    </span>
                  </button>

                  <button className="flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl hover:bg-green-50 transition-all group">
                    <Share2 className="w-5 h-5 text-gray-600 group-hover:text-green-500 transition-colors" />
                    <span className="text-sm font-medium text-gray-700 group-hover:text-green-500">
                      Share
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="mt-8 text-center">
          <button className="px-8 py-3 bg-white border-2 border-violet-200 text-violet-600 rounded-xl font-medium hover:bg-violet-50 hover:border-violet-300 transition-all">
            Load More Posts
          </button>
        </div>
      </div>
    </div>
  );
}
