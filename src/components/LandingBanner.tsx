import React from 'react';
import { ArrowRight, Flower, Leaf, Coffee } from 'lucide-react';

const LandingBanner: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-pink-50 via-rose-25 to-orange-50 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Abstract Curves */}
        <div className="absolute top-20 -left-32 w-96 h-96 bg-pink-100/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 -right-32 w-80 h-80 bg-blue-100/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-orange-50/40 rounded-full blur-2xl"></div>
        
        {/* Floating Flower Icons */}
        <Flower className="absolute top-32 left-16 text-pink-200/40 w-8 h-8 animate-pulse" />
        <Flower className="absolute top-96 right-24 text-pink-300/30 w-6 h-6 animate-pulse delay-1000" />
        <Leaf className="absolute bottom-40 left-32 text-green-200/40 w-7 h-7 animate-pulse delay-500" />
        <Leaf className="absolute top-64 right-16 text-green-300/30 w-5 h-5 animate-pulse delay-1500" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 container mx-auto px-6 py-16 lg:py-24">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Welcome Text */}
          <p className="text-rose-400/80 text-sm lg:text-base font-serif italic mb-4 tracking-wide">
            Welcome To The Home Of...
          </p>

          {/* Main Title */}
          <h1 className="text-4xl lg:text-6xl xl:text-7xl font-bold mb-8 leading-tight">
            <span className="bg-gradient-to-r from-pink-400 via-rose-400 to-pink-500 bg-clip-text text-transparent">
              Life is Beautiful
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 bg-clip-text text-transparent">
              Parenting Program
            </span>
          </h1>

          {/* Subheading */}
          <h2 className="text-2xl lg:text-3xl font-semibold text-blue-700 mb-8 tracking-wide">
            Transform Your Parenting Experience
          </h2>

          {/* Hero Image Container */}
          <div className="relative my-12 lg:my-16">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-200/20 to-blue-200/20 rounded-3xl blur-xl transform rotate-1"></div>
              <img 
                src="https://media.istockphoto.com/id/1441430533/photo/woman-with-closed-eyes-enjoying-a-cup-of-coffee.jpg?s=612x612&w=0&k=20&c=e-bIq9pW-M6uLzx89jyeaEU5x35gDUFXibl4M3yF25A="
                alt="Person holding a warm coffee cup"
                className="relative z-10 w-80 h-80 lg:w-96 lg:h-96 object-cover rounded-3xl shadow-2xl mx-auto transform hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-pink-300/30 to-orange-300/30 rounded-full blur-lg"></div>
              <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-gradient-to-br from-blue-300/20 to-purple-300/20 rounded-full blur-lg"></div>
            </div>
          </div>

          {/* Tagline */}
          <p className="text-gray-600 text-lg lg:text-xl max-w-3xl mx-auto mb-12 leading-relaxed font-light">
            Relax on a daily basis, relish your cup of coffee, and embrace the journey of 
            parenthood you've been missing
          </p>

          {/* CTA Button */}
          <div className="mb-16">
            <button className="group bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 lg:px-10 lg:py-5 rounded-2xl font-semibold text-lg lg:text-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center mx-auto gap-3">
              Get Started Free
              <ArrowRight className="w-5 h-5 lg:w-6 lg:h-6 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>

          {/* Nature Logo */}
          <div className="flex justify-center items-center gap-2 text-green-600/70">
            <div className="flex items-center gap-1">
              <Leaf className="w-4 h-4" />
              <Coffee className="w-5 h-5" />
              <Flower className="w-4 h-4" />
            </div>
            <span className="text-sm font-medium tracking-wider">Bhooshala</span>
          </div>

        </div>
      </div>

      {/* Bottom Decorative Wave */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/60 to-transparent"></div>
    </div>
  );
};

export default LandingBanner;