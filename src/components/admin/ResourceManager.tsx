import React, { useState } from 'react';
import { 
  Box, Shield, Wrench, CheckCircle2, AlertTriangle, 
  Plus, X, MapPin, Sparkles, Cpu, Activity
} from 'lucide-react';
import { StorageService } from '../../services/storageService';
import { Resource, ResourceType } from '../../types';

export const ResourceManager: React.FC = () => {
  const [resources, setResources] = useState<Resource[]>(() => StorageService.getResources());
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<string>('ALL');

  const refreshResources = () => {
    setResources([...StorageService.getResources()]);
  };

  const handleStatusChange = (resourceId: string, status: 'AVAILABLE' | 'OCCUPIED' | 'MAINTENANCE') => {
    StorageService.updateResourceStatus(resourceId, status);
    refreshResources();
  };

  const filteredResources = resources.filter(r => 
    selectedTypeFilter === 'ALL' || r.type === selectedTypeFilter
  );

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      
      {/* Header */}
      <div className="glass-panel rounded-3xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-indigo-500/20">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-black px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Facility & Physical Assets
            </span>
            <span className="text-xs text-slate-400">Rooms, Diagnostic Bays & Equipment Allocation</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white mt-1">
            Resource & Asset Operations
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400 font-semibold">Filter Type:</span>
          <select
            value={selectedTypeFilter}
            onChange={(e) => setSelectedTypeFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
          >
            <option value="ALL">All Resource Types</option>
            <option value="ROOM">Rooms & Suites</option>
            <option value="EQUIPMENT">Specialized Equipment</option>
            <option value="VEHICLE">Fleet Vehicles</option>
            <option value="SUITE">VIP Suites</option>
          </select>
        </div>
      </div>

      {/* Resource Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((res) => (
          <div 
            key={res.id}
            className="glass-card rounded-3xl p-6 border-slate-700/60 hover:border-emerald-500/40 space-y-5 transition-all relative overflow-hidden"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                  {res.type}
                </span>
                <h3 className="text-sm font-bold text-white mt-1.5">{res.name}</h3>
              </div>

              {/* Status Indicator */}
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                res.status === 'AVAILABLE' 
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                  : res.status === 'OCCUPIED'
                    ? 'bg-blue-500/15 text-blue-300 border-blue-500/30'
                    : 'bg-rose-500/15 text-rose-300 border-rose-500/30'
              }`}>
                ● {res.status}
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">{res.description}</p>

            {/* Features Tags */}
            {res.features && (
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Features & Equipment</span>
                <div className="flex flex-wrap gap-1.5">
                  {res.features.map((feat, i) => (
                    <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-slate-800/90 text-slate-300 border border-slate-700">
                      {feat}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Status Toggler */}
            <div className="pt-3 border-t border-slate-800 space-y-2">
              <span className="text-[10px] text-slate-400 block">Override Operational Status:</span>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => handleStatusChange(res.id, 'AVAILABLE')}
                  className={`py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                    res.status === 'AVAILABLE' 
                      ? 'bg-emerald-600 text-white shadow-sm' 
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  Available
                </button>
                <button
                  onClick={() => handleStatusChange(res.id, 'OCCUPIED')}
                  className={`py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                    res.status === 'OCCUPIED' 
                      ? 'bg-blue-600 text-white shadow-sm' 
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  Occupied
                </button>
                <button
                  onClick={() => handleStatusChange(res.id, 'MAINTENANCE')}
                  className={`py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                    res.status === 'MAINTENANCE' 
                      ? 'bg-rose-600 text-white shadow-sm' 
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  Maintenance
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
