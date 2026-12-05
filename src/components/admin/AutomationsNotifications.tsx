import React, { useState } from 'react';
import { 
  Zap, MessageSquare, Mail, Bell, Play, CheckCircle2, 
  Smartphone, Eye, Sliders, ToggleLeft, ToggleRight, Sparkles
} from 'lucide-react';
import { StorageService } from '../../services/storageService';
import { AutomationRule } from '../../types';

export const AutomationsNotifications: React.FC = () => {
  const [rules, setRules] = useState<AutomationRule[]>(() => StorageService.getAutomationRules());
  const [selectedRule, setSelectedRule] = useState<AutomationRule>(rules[0]);
  const [testSent, setTestSent] = useState<boolean>(false);

  const refreshRules = () => {
    setRules([...StorageService.getAutomationRules()]);
  };

  const handleToggle = (id: string) => {
    StorageService.toggleAutomationRule(id);
    refreshRules();
  };

  const handleTestTrigger = (id: string) => {
    StorageService.triggerAutomationTest(id);
    refreshRules();
    setTestSent(true);
    setTimeout(() => setTestSent(false), 2500);
  };

  // Interpolate variables for preview
  const getInterpolatedText = (template: string) => {
    return template
      .replace(/{{customer_name}}/g, 'David Sterling')
      .replace(/{{booking_code}}/g, 'NX-9101')
      .replace(/{{service_name}}/g, 'Cardiology Ultrasound')
      .replace(/{{staff_name}}/g, 'Dr. Marcus Vance')
      .replace(/{{booking_date}}/g, 'Sep 5, 2026')
      .replace(/{{booking_time}}/g, '10:00 AM')
      .replace(/{{location_name}}/g, 'Downtown Medical Pavilion')
      .replace(/{{resource_name}}/g, 'Echo Bay 2')
      .replace(/{{business_name}}/g, 'NexusOps Healthcare')
      .replace(/{{invoice_number}}/g, 'INV-2026-0891')
      .replace(/{{booking_url}}/g, 'https://nexusops.io/p/nx9101')
      .replace(/{{reschedule_url}}/g, 'https://nexusops.io/r/nx9101')
      .replace(/{{review_url}}/g, 'https://nexusops.io/feedback')
      .replace(/{{tracking_url}}/g, 'https://nexusops.io/track/van04');
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      
      {/* Header */}
      <div className="glass-panel rounded-3xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-indigo-500/20">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-black px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Event-Driven Workflows
            </span>
            <span className="text-xs text-slate-400">Automated SMS, Email & Operational Push Engine</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white mt-1">
            Automations & Trigger Rules
          </h1>
        </div>
      </div>

      {/* Main Grid: Left Rules List, Right Visual Previewer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Active Automation Rules */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-400 px-2">
            <span>Configured Event Triggers ({rules.length})</span>
            <span>Channel & Delivery Status</span>
          </div>

          <div className="space-y-3">
            {rules.map((rule) => (
              <div 
                key={rule.id}
                onClick={() => setSelectedRule(rule)}
                className={`p-5 rounded-2xl border cursor-pointer transition-all space-y-3 ${
                  selectedRule.id === rule.id
                    ? 'bg-indigo-600/15 border-indigo-500 shadow-xl shadow-indigo-500/10'
                    : 'bg-slate-900/70 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl border ${
                      rule.channel === 'SMS' 
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                        : rule.channel === 'EMAIL'
                          ? 'bg-blue-500/10 border-blue-500/30 text-blue-400'
                          : 'bg-purple-500/10 border-purple-500/30 text-purple-400'
                    }`}>
                      {rule.channel === 'SMS' ? <Smartphone className="w-5 h-5" /> : <Mail className="w-5 h-5" />}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">{rule.name}</h3>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-0.5">
                        <span>Trigger: <strong className="text-indigo-300">{rule.triggerType}</strong></span>
                        <span>•</span>
                        <span>Recipient: <strong className="text-slate-200">{rule.recipient}</strong></span>
                      </div>
                    </div>
                  </div>

                  {/* Toggle button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggle(rule.id);
                    }}
                    className={`px-3 py-1 rounded-full text-xs font-bold border transition-colors ${
                      rule.active 
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' 
                        : 'bg-slate-800 text-slate-500 border-slate-700'
                    }`}
                  >
                    {rule.active ? '● Active' : '○ Paused'}
                  </button>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed">{rule.description}</p>

                {/* Footer stats */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-[10px] text-slate-500">
                  <span>Dispatched: <strong className="text-slate-300">{rule.triggerCount} times</strong></span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTestTrigger(rule.id);
                    }}
                    className="flex items-center gap-1 text-indigo-400 hover:text-indigo-300 font-bold"
                  >
                    <Play className="w-3 h-3" /> Test Dispatch Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Col: Live Template Visualizer (Phone & Email Preview) */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-400 px-2">
            <span>Live Message Simulator</span>
            <span className="text-indigo-400 font-bold">Dynamic Variables</span>
          </div>

          <div className="glass-panel rounded-3xl p-6 space-y-5 border-slate-700/60 sticky top-24">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-white uppercase">{selectedRule.name}</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-bold">
                {selectedRule.channel}
              </span>
            </div>

            {/* Simulated Device Preview */}
            {selectedRule.channel === 'SMS' ? (
              <div className="max-w-xs mx-auto rounded-3xl bg-slate-950 border-4 border-slate-800 p-4 space-y-3 shadow-2xl">
                <div className="w-16 h-1 bg-slate-700 rounded-full mx-auto" />
                
                <div className="text-center text-[10px] text-slate-500 font-bold">
                  iMessage / SMS • Today 09:41 AM
                </div>

                <div className="p-3.5 rounded-2xl bg-indigo-600 text-white text-xs leading-relaxed shadow-md">
                  {getInterpolatedText(selectedRule.template)}
                </div>

                <div className="text-[9px] text-slate-500 text-center">Delivered with read receipt</div>
              </div>
            ) : (
              <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-3 shadow-xl text-xs">
                <div className="border-b border-slate-800 pb-2 space-y-1 text-[11px] text-slate-400">
                  <div>From: <strong className="text-white">NexusOps Notifications &lt;no-reply@nexusops.com&gt;</strong></div>
                  <div>To: <strong className="text-white">David Sterling &lt;d.sterling@acmecorp.com&gt;</strong></div>
                  <div>Subject: <strong className="text-indigo-300">Appointment Confirmation & Details</strong></div>
                </div>

                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 text-xs leading-relaxed space-y-2">
                  <p>{getInterpolatedText(selectedRule.template)}</p>
                  <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-500">
                    NexusOps Automation Hub • 2026
                  </div>
                </div>
              </div>
            )}

            {/* Action Bar */}
            <div className="pt-2">
              <button
                onClick={() => handleTestTrigger(selectedRule.id)}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-xs font-bold text-white shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-1.5 transition-all"
              >
                {testSent ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Dispatched Successfully!
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" /> Trigger Test Event
                  </>
                )}
              </button>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
