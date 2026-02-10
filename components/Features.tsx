
import React from 'react';
import { Cpu, Globe, Zap, BarChart3, ShieldCheck, Users } from 'lucide-react';

const featureList = [
  {
    title: "AI Automation",
    desc: "Seamlessly integrate LLMs into your existing workflows to automate tedious tasks.",
    icon: <Cpu className="w-8 h-8 text-indigo-600" />,
  },
  {
    title: "Global Scalability",
    desc: "Our infrastructure grows with you, ensuring zero downtime regardless of load.",
    icon: <Globe className="w-8 h-8 text-indigo-600" />,
  },
  {
    title: "Instant Analytics",
    desc: "Real-time dashboards powered by D3 and Recharts for actionable data insights.",
    icon: <BarChart3 className="w-8 h-8 text-indigo-600" />,
  },
  {
    title: "Lightning Speed",
    desc: "Optimized delivery networks ensure your digital assets load in under 200ms.",
    icon: <Zap className="w-8 h-8 text-indigo-600" />,
  },
  {
    title: "Enterprise Security",
    desc: "Bank-grade encryption and SOC2 compliance out of the box for all projects.",
    icon: <ShieldCheck className="w-8 h-8 text-indigo-600" />,
  },
  {
    title: "Collaborative Tools",
    desc: "Built-in team management and shared workspaces for frictionless execution.",
    icon: <Users className="w-8 h-8 text-indigo-600" />,
  }
];

const Features: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-20">
        <h2 className="text-base font-semibold text-indigo-600 tracking-wide uppercase">Core Capabilities</h2>
        <p className="mt-2 text-4xl font-extrabold text-slate-900 sm:text-5xl">
          Everything you need to dominate the digital age.
        </p>
        <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto">
          We combine cutting-edge technology with intuitive design to give your business the edge it deserves.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featureList.map((f, i) => (
          <div key={i} className="p-8 bg-slate-50 rounded-3xl border border-slate-100 hover:border-indigo-200 transition-all hover:-translate-y-1 group">
            <div className="bg-white w-14 h-14 rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all">
              {React.cloneElement(f.icon as React.ReactElement, { className: 'w-8 h-8 text-indigo-600 group-hover:text-white' })}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">{f.title}</h3>
            <p className="text-slate-600 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;
