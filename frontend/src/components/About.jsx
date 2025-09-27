import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Building, Users, Trophy, Target, ArrowRight } from 'lucide-react';
import { mockData } from '../mock';

const About = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <Badge className="mb-4 px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-100">
            About Us
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Pioneering AI Data Excellence Since 2017
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Founded with a vision to bridge the gap between raw data and intelligent AI, 
            Taarini Infotech has evolved into a trusted partner for organizations worldwide.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h3 className="text-3xl font-bold text-slate-900 mb-6">Our Journey</h3>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Established in 2017 and incorporated as an LLP in 2019, Taarini Infotech emerged from 
              a simple yet powerful idea: high-quality data is the foundation of exceptional AI.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Today, we stand as a leading provider of AI-related data services, serving organizations 
              across the globe with our expertise in multilingual data processing, annotation, and 
              quality assurance.
            </p>
            
            {/* Key Achievements */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <span className="text-slate-700">Incorporated as LLP on July 26, 2019</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <span className="text-slate-700">Registered office in Dewas, Madhya Pradesh</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <span className="text-slate-700">Active LLP under ROC Gwalior jurisdiction</span>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-gradient-to-br from-slate-100 to-slate-200 rounded-3xl p-8 shadow-xl">
              <div className="grid grid-cols-2 gap-6">
                {mockData.stats.map((stat, index) => (
                  <div key={index} className="text-center p-6 bg-white rounded-2xl shadow-sm">
                    <div className="text-3xl font-bold text-slate-900 mb-2">{stat.value}</div>
                    <div className="text-sm text-slate-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-500/10 rounded-full blur-xl"></div>
          </div>
        </div>

        {/* Leadership Section */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-slate-900 text-center mb-12">Leadership Team</h3>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {mockData.team.founders.map((founder, index) => (
              <Card key={index} className="hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                <CardContent className="p-8 text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-slate-200 to-slate-300 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-slate-600 font-bold text-2xl">
                      {founder.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">{founder.name}</h4>
                  <p className="text-slate-600">{founder.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Values Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: Target,
              title: "Precision",
              description: "Meticulous attention to data accuracy and quality standards"
            },
            {
              icon: Users,
              title: "Expertise",
              description: "150+ trained professionals with specialized domain knowledge"
            },
            {
              icon: Building,
              title: "Reliability",
              description: "Consistent delivery and long-term partnership approach"
            },
            {
              icon: Trophy,
              title: "Excellence",
              description: "Commitment to exceeding expectations in every project"
            }
          ].map((value, index) => {
            const IconComponent = value.icon;
            return (
              <Card key={index} className="text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h4>
                  <p className="text-slate-600 leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;