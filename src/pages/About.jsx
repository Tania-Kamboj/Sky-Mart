import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Truck, Heart, Star } from 'lucide-react';
import { stats, teamMembers, values } from '../data/mockData';

const iconMap = {
  shield: Shield,
  truck: Truck,
  heart: Heart,
  star: Star,
};

const About = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 animate-fade-in">
      
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-sky-300 rounded-2xl mb-4">
          <span className="text-3xl">⚡</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">About <span className="text-sky-300">SkyMart</span></h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          SkyMart is a next-generation e-commerce platform built to make online shopping fast, fair, and enjoyable — for everyone.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="stat-card text-center">
          <div className="text-3xl font-bold text-gray-900 mb-1">{stats.products}</div>
          <div className="text-sm text-gray-600">Products</div>
        </div>
        <div className="stat-card text-center">
          <div className="text-3xl font-bold text-gray-900 mb-1">{stats.customers}</div>
          <div className="text-sm text-gray-600">Happy Customers</div>
        </div>
        <div className="stat-card text-center">
          <div className="text-3xl font-bold text-gray-900 mb-1">{stats.rating}</div>
          <div className="text-sm text-gray-600">Avg. Rating</div>
        </div>
        <div className="stat-card text-center">
          <div className="text-3xl font-bold text-gray-900 mb-1">{stats.delivery}</div>
          <div className="text-sm text-gray-600">On-time Delivery</div>
        </div>
      </div>

      {/* Our Story */}
      <div className="bg-white border border-gray-200 rounded-3xl p-8 md:p-12 shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Story</h2>
        <div className="space-y-4 text-gray-600 leading-relaxed">
          <p>SkyMart started in 2022 as a small side project — two engineers tired of bloated, slow e-commerce experiences. We asked ourselves: what if shopping online was actually <em className="text-sky-300 not-italic font-medium">enjoyable</em>?</p>
          <p>Three years later, SkyMart serves over 50,000 customers across the country. We stock electronics, fashion, jewelry, and everyday essentials — all at prices that don't require a second mortgage.</p>
          <p>We're still the same team at heart: obsessed with speed, transparency, and making you feel good about every purchase you make here.</p>
        </div>
      </div>

      {/* What We Stand For */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">What We Stand For</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {values.map((value, idx) => {
            const Icon = iconMap[value.icon];
            return (
              <div key={idx} className="stat-card flex items-start gap-4">
                <div className="p-3 bg-sky-300/10 rounded-xl text-sky-300">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{value.title}</h3>
                  <p className="text-sm text-gray-600">{value.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Meet the Team */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Meet the Team</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {teamMembers.map((member, idx) => (
            <div key={idx} className="stat-card text-center">
              <div className={`w-12 h-12 ${member.color} rounded-xl flex items-center justify-center text-white font-bold text-xl mx-auto mb-3`}>
                {member.initial}
              </div>
              <h3 className="font-bold text-gray-900 text-sm">{member.name}</h3>
              <p className="text-xs text-gray-600">{member.role}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-white border border-sky-300/30 rounded-3xl p-8 md:p-12 text-center shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Ready to shop?</h2>
        <p className="text-gray-600 mb-6">Explore thousands of products at unbeatable prices.</p>
        <Link to="/shop" className="btn-primary inline-flex items-center gap-2">
          Browse Products <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
};

export default About;