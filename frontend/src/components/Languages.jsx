import React from 'react';
import { Badge } from './ui/badge';
import { Globe, Zap } from 'lucide-react';
import { mockData } from '../mock';

const Languages = () => {
  const indianLanguages = mockData.languages.filter(lang => lang.category === 'Indian');
  const internationalLanguages = mockData.languages.filter(lang => lang.category === 'International');

  return (
    <section className="py-24 bg-slate-900">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <Badge className="mb-4 px-4 py-2 bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
            <Globe className="w-4 h-4 mr-2" />
            Global Reach
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Supporting 70+ Languages Worldwide
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Our multilingual expertise spans across continents, ensuring your AI models 
            understand and process data in diverse languages with cultural accuracy.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Indian Languages Section */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Indian Languages</h3>
                <p className="text-slate-400">Regional expertise with cultural understanding</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {indianLanguages.map((language, index) => (
                <div 
                  key={index} 
                  className="bg-gradient-to-br from-slate-800/50 to-slate-700/50 backdrop-blur-sm border border-slate-600/30 rounded-xl p-4 text-center hover:border-orange-500/50 hover:bg-orange-500/10 transition-all duration-300 hover:scale-105"
                >
                  <div className="text-white font-semibold">{language.name}</div>
                </div>
              ))}
            </div>
          </div>

          {/* International Languages Section */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">International Languages</h3>
                <p className="text-slate-400">Global coverage for worldwide markets</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {internationalLanguages.map((language, index) => (
                <div 
                  key={index} 
                  className="bg-gradient-to-br from-slate-800/50 to-slate-700/50 backdrop-blur-sm border border-slate-600/30 rounded-xl p-4 text-center hover:border-blue-500/50 hover:bg-blue-500/10 transition-all duration-300 hover:scale-105"
                >
                  <div className="text-white font-semibold">{language.name}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Languages Note */}
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500/20 backdrop-blur-sm border border-emerald-500/30 rounded-full text-emerald-400">
              <span className="text-lg font-semibold">+56 More Languages</span>
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
            </div>
            <p className="text-slate-400 mt-4">
              Including various dialects and specialized linguistic requirements
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Languages;