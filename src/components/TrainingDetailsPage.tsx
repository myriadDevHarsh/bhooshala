import React, { useState, useEffect } from 'react';
import { ArrowRight, Check, Clock, Calendar, Users, Star, ArrowLeft } from 'lucide-react';

interface TrainingDetailsPageProps {
  onBack: () => void;
}

const TrainingDetailsPage: React.FC<TrainingDetailsPageProps> = ({ onBack }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 32,
    seconds: 45
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const benefits = [
    "Proven strategies to reduce daily parenting stress",
    "Effective communication techniques for difficult conversations",
    "Tools to handle aggressive behavior without losing your calm",
    "Methods to build trust when dealing with lying",
    "Creating peaceful family routines that actually work",
    "Self-care practices for overwhelmed parents"
  ];

  const discoveries = [
    "Why traditional discipline methods often backfire",
    "The secret to getting your child to listen the first time",
    "How to turn meltdowns into teachable moments",
    "The 3-step process to rebuild connection after conflict"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 via-pink-25 to-blue-25">
      {/* Back Button */}
      <div className="absolute top-6 left-6 z-20">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors duration-200"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">Back</span>
        </button>
      </div>

      <div className="container mx-auto px-6 py-16 lg:py-20">
        <div className="max-w-4xl mx-auto">
          
          {/* Main Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl lg:text-5xl font-bold mb-4 leading-tight">
              <span className="bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent pb-2">
                3 Logistical Ways To Discipline Your Child
              </span>
              <br />
              <span className="text-gray-800">From Driving You Mad</span>
            </h1>
            
            <p className="text-red-500 text-xl lg:text-2xl font-serif italic mt-6 mb-8">
              Even If They Are Showing Aggressive Behavior & Lying To You
            </p>
            
            <div className="bg-blue-50 rounded-2xl p-6 mb-8 border border-blue-100">
              <p className="text-blue-700 text-lg lg:text-xl font-semibold mb-2">
                2 Hours of Live, Immersive and Interactive
              </p>
              <p className="text-blue-600 text-xl lg:text-2xl font-bold">
                Online Transformational Parenting Training
              </p>
            </div>

            {/* Event Details */}
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <div className="bg-white rounded-xl p-4 shadow-sm border border-pink-100">
                <Calendar className="w-6 h-6 text-pink-500 mx-auto mb-2" />
                <p className="font-semibold text-gray-800">Date</p>
                <p className="text-gray-600">March 15, 2025</p>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm border border-blue-100">
                <Clock className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                <p className="font-semibold text-gray-800">Time</p>
                <p className="text-gray-600">7:00 PM EST</p>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm border border-green-100">
                <Users className="w-6 h-6 text-green-500 mx-auto mb-2" />
                <p className="font-semibold text-gray-800">Duration</p>
                <p className="text-gray-600">2 Hours</p>
              </div>
            </div>

            {/* Register Button */}
            <button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 mb-8">
              Register For The Training
            </button>

            {/* Countdown Timer */}
            <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-2xl p-6 border border-red-100 mb-12">
              <p className="text-red-600 font-semibold mb-4">Limited Time Offer Ends In:</p>
              <div className="grid grid-cols-4 gap-4 max-w-md mx-auto">
                <div className="bg-white rounded-lg p-3 shadow-sm">
                  <div className="text-2xl font-bold text-red-600">{timeLeft.days}</div>
                  <div className="text-xs text-gray-500 uppercase">Days</div>
                </div>
                <div className="bg-white rounded-lg p-3 shadow-sm">
                  <div className="text-2xl font-bold text-red-600">{timeLeft.hours}</div>
                  <div className="text-xs text-gray-500 uppercase">Hours</div>
                </div>
                <div className="bg-white rounded-lg p-3 shadow-sm">
                  <div className="text-2xl font-bold text-red-600">{timeLeft.minutes}</div>
                  <div className="text-xs text-gray-500 uppercase">Minutes</div>
                </div>
                <div className="bg-white rounded-lg p-3 shadow-sm">
                  <div className="text-2xl font-bold text-red-600">{timeLeft.seconds}</div>
                  <div className="text-xs text-gray-500 uppercase">Seconds</div>
                </div>
              </div>
            </div>
          </div>

          {/* What You'll Receive Section */}
          <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl mb-12 border border-pink-100">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-8 text-center">
              On This Training You Will Receive...
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-4 p-4 rounded-xl hover:bg-blue-25 transition-colors duration-200">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center mt-1">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-gray-700 leading-relaxed">{benefit}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Discoveries Section */}
          <div className="bg-gradient-to-r from-blue-50 to-pink-50 rounded-3xl p-8 lg:p-12 mb-12 border border-blue-100">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-8 text-center">
              And, you'll discover...
            </h3>
            <div className="space-y-4">
              {discoveries.map((discovery, index) => (
                <div key={index} className="flex items-start gap-4 p-4 bg-white/60 rounded-xl">
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-pink-400 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {index + 1}
                  </div>
                  <p className="text-gray-700 font-medium leading-relaxed">{discovery}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Trainer Profile */}
          <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl mb-12 border border-pink-100">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-8 text-center">
              Meet Your Trainer
            </h3>
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <img 
                  src="https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=300"
                  alt="Sarah Johnson - Parenting Expert"
                  className="w-32 h-32 lg:w-40 lg:h-40 rounded-full object-cover shadow-lg"
                />
              </div>
              <div className="text-center md:text-left">
                <h4 className="text-xl lg:text-2xl font-bold text-gray-800 mb-2">Sarah Johnson</h4>
                <p className="text-blue-600 font-semibold mb-4">Certified Parenting Coach & Child Psychologist</p>
                <div className="flex justify-center md:justify-start gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 leading-relaxed max-w-md">
                  With over 15 years of experience helping families transform their relationships, 
                  Sarah has guided thousands of parents through challenging behavioral issues to 
                  create peaceful, loving homes.
                </p>
              </div>
            </div>
          </div>

          {/* Final CTA */}
          <div className="text-center">
            <button className="group bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-12 py-6 rounded-2xl font-bold text-xl lg:text-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center mx-auto gap-4">
              YES! Reserve My Spot
              <ArrowRight className="w-6 h-6 lg:w-7 lg:h-7 group-hover:translate-x-2 transition-transform duration-300" />
            </button>
            <p className="text-gray-500 text-sm mt-4">
              Limited spots available • Secure your place now
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TrainingDetailsPage;