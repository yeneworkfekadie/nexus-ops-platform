import React, { useState } from 'react';
import { 
  Code2, Send, Copy, Check, Key, Zap, 
  ShieldCheck, RefreshCw, Terminal, Layers
} from 'lucide-react';
import { StorageService } from '../../services/storageService';

export const ApiIntegrationsExplorer: React.FC = () => {
  const [selectedEndpoint, setSelectedEndpoint] = useState<string>('GET_BOOKINGS');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [responseOutput, setResponseOutput] = useState<any>(null);
  const [copiedKey, setCopiedKey] = useState<boolean>(false);
  const [apiKey] = useState<string>('nx_live_89420192837190472615');

  const endpoints = [
    {
      id: 'GET_BOOKINGS',
      method: 'GET',
      path: '/api/v1/bookings',
      description: 'Fetch all operational bookings filtered by date, staff, or status.',
      methodColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
    },
    {
      id: 'GET_AVAILABILITY',
      method: 'GET',
      path: '/api/v1/availability?serviceId=srv-1&date=2026-09-05',
      description: 'Query real-time slot availability with buffer and conflict checks.',
      methodColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
    },
    {
      id: 'POST_BOOKING',
      method: 'POST',
      path: '/api/v1/bookings',
      description: 'Programmatically create and confirm an appointment with auto-dispatch.',
      methodColor: 'bg-blue-500/20 text-blue-400 border-blue-500/40',
      sampleBody: {
        serviceId: 'srv-1',
        staffId: 'st-1',
        date: '2026-09-06',
        startTime: '10:00',
        customer: {
          name: 'Sarah Connor',
          email: 's.connor@cyberdyne.com',
          phone: '+1 555 940 1200'
        },
        addons: ['add-1']
      }
    },
    {
      id: 'POST_WEBHOOK_STRIPE',
      method: 'POST',
      path: '/api/v1/webhooks/stripe',
      description: 'Stripe webhook receiver for charge.succeeded and refund events.',
      methodColor: 'bg-purple-500/20 text-purple-400 border-purple-500/40',
      sampleBody: {
        event: 'payment_intent.succeeded',
        id: 'pi_3MtwBwLkdIwHu7ix28q3t8A',
        amount: 35500,
        currency: 'usd',
        metadata: { bookingCode: 'NX-9101' }
      }
    }
  ];

  const handleExecuteRequest = () => {
    setIsLoading(true);
    setResponseOutput(null);

    setTimeout(() => {
      const activeEndpoint = endpoints.find(e => e.id === selectedEndpoint);
      if (!activeEndpoint) return;

      if (selectedEndpoint === 'GET_BOOKINGS') {
        const bookings = StorageService.getBookings();
        setResponseOutput({
          status: 200,
          latency: '34ms',
          data: {
            count: bookings.length,
            results: bookings.slice(0, 3)
          }
        });
      } else if (selectedEndpoint === 'GET_AVAILABILITY') {
        const data = StorageService.getIndustryData();
        const slots = StorageService.generateAvailableTimeSlots(data.services[0], data.staff[0], '2026-09-05');
        setResponseOutput({
          status: 200,
          latency: '28ms',
          data: {
            date: '2026-09-05',
            serviceId: 'srv-1',
            staffId: 'st-1',
            availableSlotsCount: slots.filter(s => s.available).length,
            slots: slots.slice(0, 6)
          }
        });
      } else if (selectedEndpoint === 'POST_BOOKING') {
        setResponseOutput({
          status: 201,
          latency: '62ms',
          data: {
            success: true,
            bookingCode: 'NX-9821',
            status: 'CONFIRMED',
            totalPrice: 245.00,
            invoiceId: 'INV-2026-9821',
            qrCheckInUrl: 'https://nexusops.io/qr/NX-9821'
          }
        });
      } else if (selectedEndpoint === 'POST_WEBHOOK_STRIPE') {
        setResponseOutput({
          status: 200,
          latency: '19ms',
          data: {
            received: true,
            processedAt: new Date().toISOString(),
            action: 'INVOICE_MARKED_AS_PAID',
            bookingCode: 'NX-9101'
          }
        });
      }
      setIsLoading(false);
    }, 450);
  };

  const handleCopyApiKey = () => {
    navigator.clipboard.writeText(apiKey);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      
      {/* Header */}
      <div className="glass-panel rounded-3xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-indigo-500/20">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-black px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              Developer Platform
            </span>
            <span className="text-xs text-slate-400">REST API & Webhooks Integration Sandbox</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white mt-1">
            API & Third-Party Integrations Explorer
          </h1>
        </div>

        {/* API Key Box */}
        <div className="flex items-center gap-2 bg-slate-900 border border-slate-700 px-3 py-1.5 rounded-2xl text-xs">
          <Key className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-mono text-slate-300">nx_live_894...2615</span>
          <button
            onClick={handleCopyApiKey}
            className="p-1 hover:text-white text-slate-400 transition-colors"
            title="Copy API Key"
          >
            {copiedKey ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Col: Endpoints Menu */}
        <div className="space-y-3">
          <span className="text-xs text-slate-400 font-semibold px-2 block">Available REST Endpoints</span>
          
          {endpoints.map((ep) => (
            <div
              key={ep.id}
              onClick={() => {
                setSelectedEndpoint(ep.id);
                setResponseOutput(null);
              }}
              className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-2 ${
                selectedEndpoint === ep.id
                  ? 'bg-indigo-600/20 border-indigo-500 shadow-lg shadow-indigo-500/10'
                  : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-black px-2 py-0.5 rounded border ${ep.methodColor}`}>
                  {ep.method}
                </span>
                <span className="text-xs font-mono font-bold text-white truncate">{ep.path.split('?')[0]}</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">{ep.description}</p>
            </div>
          ))}
        </div>

        {/* Right 2 Cols: Request Runner & JSON Console */}
        <div className="lg:col-span-2 space-y-5">
          {(() => {
            const activeEp = endpoints.find(e => e.id === selectedEndpoint)!;
            return (
              <div className="glass-panel rounded-3xl p-6 space-y-5 border-slate-700/60">
                
                {/* Request Bar */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <div className="flex-1 flex items-center bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono">
                    <span className={`font-bold mr-2 text-[10px] px-1.5 py-0.5 rounded ${activeEp.methodColor}`}>
                      {activeEp.method}
                    </span>
                    <span className="text-slate-300 truncate">{activeEp.path}</span>
                  </div>

                  <button
                    onClick={handleExecuteRequest}
                    disabled={isLoading}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-xs font-bold text-white shadow-md shadow-indigo-500/20 flex items-center justify-center gap-2 transition-all"
                  >
                    {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    Send Request
                  </button>
                </div>

                {/* Request Body if POST */}
                {activeEp.sampleBody && (
                  <div className="space-y-1.5">
                    <span className="text-xs font-bold text-slate-400 uppercase">JSON Request Payload</span>
                    <pre className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 text-xs font-mono text-indigo-300 overflow-x-auto">
                      {JSON.stringify(activeEp.sampleBody, null, 2)}
                    </pre>
                  </div>
                )}

                {/* Response Console */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-bold uppercase flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-indigo-400" /> Response Terminal Output
                    </span>
                    {responseOutput && (
                      <div className="flex items-center gap-2">
                        <span className="text-emerald-400 font-mono font-bold">200 OK</span>
                        <span>•</span>
                        <span className="text-slate-400 font-mono">{responseOutput.latency}</span>
                      </div>
                    )}
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs min-h-[180px] max-h-[300px] overflow-y-auto">
                    {responseOutput ? (
                      <pre className="text-emerald-400 leading-relaxed">
                        {JSON.stringify(responseOutput.data, null, 2)}
                      </pre>
                    ) : (
                      <div className="h-32 flex items-center justify-center text-slate-600">
                        Click "Send Request" to test API response & latency
                      </div>
                    )}
                  </div>
                </div>

              </div>
            );
          })()}
        </div>

      </div>

    </div>
  );
};
