
import React, { useState } from 'react';
import { ArrowRight, Sparkles, Wand2 } from 'lucide-react';
import { generateBrandingAdvice } from '../services/geminiService';
import { BrandingResponse } from '../types';

const Hero: React.FC = () => {
  const [bizName, setBizName] = useState('');
  const [niche, setNiche] = useState('');
  const [result, setResult] = useState<BrandingResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bizName || !niche) return;
    setLoading(true);
    try {
      const data = await generateBrandingAdvice(bizName, niche);
      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative pt-32 pb-20 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-br from-indigo-100/50 to-purple-100/50 blur-3xl rounded-full -z-10 opacity-70"></div>
      
      <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 text-center lg:text-left">
          <div className="inline-flex items-center px-4 py-2 bg-indigo-50 rounded-full text-indigo-700 text-sm font-semibold mb-6 border border-indigo-100">
            <Sparkles className="w-4 h-4 mr-2" />
            AI-Powered Digital Transformation
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-tight mb-6">
            Evolve Your Brand with <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">Nexus AI</span>
          </h1>
          <p className="text-xl text-slate-600 mb-10 max-w-xl">
            Harness the power of generative intelligence to build faster, reach further, and scale effortlessly.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <button className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 shadow-xl shadow-indigo-200 flex items-center justify-center transition-all group">
              Start Free Trial
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 font-bold rounded-xl border border-slate-200 hover:bg-slate-50 transition-all">
              Watch Demo
            </button>
          </div>
        </div>

        <div className="flex-1 w-full max-w-md lg:max-w-xl">
          <div className="glass-morphism rounded-3xl p-8 shadow-2xl relative">
            <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-lg border border-slate-100 animate-bounce">
              <Sparkles className="w-8 h-8 text-yellow-400" />
            </div>
            
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <Wand2 className="w-5 h-5 mr-2 text-indigo-600" />
              Try our AI Brand Strategist
            </h3>
            
            <form onSubmit={handleGenerate} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Business Name</label>
                <input 
                  type="text" 
                  value={bizName}
                  onChange={(e) => setBizName(e.target.value)}
                  placeholder="e.g. GreenPath" 
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Industry / Niche</label>
                <input 
                  type="text" 
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  placeholder="e.g. Sustainable Fashion" 
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                />
              </div>
              <button 
                type="submit"
                disabled={loading || !bizName || !niche}
                className={`w-full py-4 rounded-xl font-bold transition-all ${loading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'} text-white shadow-lg`}
              >
                {loading ? 'Consulting Gemini...' : 'Get Instant Strategy'}
              </button>
            </form>

            {result && (
              <div className="mt-6 p-4 bg-indigo-50 rounded-2xl border border-indigo-100 animate-in fade-in slide-in-from-top-4 duration-500">
                <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2">AI Suggested Slogan</p>
                <p className="text-lg font-bold text-slate-800 mb-4 italic">"{result.slogan}"</p>
                <div className="h-px bg-indigo-100 w-full mb-4"></div>
                <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2">Strategy Note</p>
                <p className="text-sm text-slate-700 leading-relaxed">{result.recommendation}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
