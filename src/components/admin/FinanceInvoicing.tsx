import React, { useState } from 'react';
import { 
  FileText, DollarSign, Download, Printer, CheckCircle2, 
  Clock, AlertCircle, Search, Filter, X, ArrowUpRight
} from 'lucide-react';
import { StorageService } from '../../services/storageService';
import { Invoice } from '../../types';
import { formatCurrency, formatDate, getStatusBadgeColor } from '../../utils/formatters';

export const FinanceInvoicing: React.FC = () => {
  const [invoices, setInvoices] = useState<Invoice[]>(() => StorageService.getInvoices());
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const refreshInvoices = () => {
    setInvoices([...StorageService.getInvoices()]);
  };

  const totalCollected = invoices
    .filter(i => i.status === 'PAID')
    .reduce((sum, i) => sum + i.totalAmount, 0);

  const totalPending = invoices
    .filter(i => i.status === 'SENT' || i.status === 'OVERDUE')
    .reduce((sum, i) => sum + i.totalAmount, 0);

  const filteredInvoices = invoices.filter(inv => {
    const matchesStatus = statusFilter === 'ALL' || inv.status === statusFilter;
    const matchesSearch = 
      inv.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.customerName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handlePayInvoice = (id: string) => {
    StorageService.payInvoice(id);
    refreshInvoices();
    if (selectedInvoice && selectedInvoice.id === id) {
      const updated = StorageService.getInvoices().find(i => i.id === id);
      if (updated) setSelectedInvoice(updated);
    }
  };

  const handleExportCSV = () => {
    const headers = ['Invoice Number', 'Customer Name', 'Issue Date', 'Subtotal', 'Tax', 'Total', 'Status'];
    const rows = filteredInvoices.map(i => [
      i.invoiceNumber,
      `"${i.customerName}"`,
      i.issueDate,
      i.amountSubtotal,
      i.taxAmount,
      i.totalAmount,
      i.status
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `NexusOps_Invoices_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      
      {/* Header */}
      <div className="glass-panel rounded-3xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-indigo-500/20">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-black px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Financial Engine
            </span>
            <span className="text-xs text-slate-400">Automated Invoicing & Revenue Reconciliation</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white mt-1">
            Invoicing & Payment Operations
          </h1>
        </div>

        <button
          onClick={handleExportCSV}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white border border-slate-700 flex items-center gap-2 transition-colors"
        >
          <Download className="w-4 h-4 text-indigo-400" /> Export CSV
        </button>
      </div>

      {/* Financial Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card rounded-2xl p-5 border-slate-700/60">
          <span className="text-xs font-bold text-slate-400 uppercase">Total Collected</span>
          <div className="text-2xl font-black text-emerald-400 mt-2">{formatCurrency(totalCollected)}</div>
          <span className="text-[11px] text-slate-500 mt-1 block">Successfully reconciled payments</span>
        </div>

        <div className="glass-card rounded-2xl p-5 border-slate-700/60">
          <span className="text-xs font-bold text-slate-400 uppercase">Pending Receivable</span>
          <div className="text-2xl font-black text-amber-400 mt-2">{formatCurrency(totalPending)}</div>
          <span className="text-[11px] text-slate-500 mt-1 block">Invoices issued / on-site due</span>
        </div>

        <div className="glass-card rounded-2xl p-5 border-slate-700/60">
          <span className="text-xs font-bold text-slate-400 uppercase">Total Invoices Issued</span>
          <div className="text-2xl font-black text-white mt-2">{invoices.length} Invoices</div>
          <span className="text-[11px] text-indigo-400 mt-1 block">Automated tax & receipt generated</span>
        </div>
      </div>

      {/* Invoices List */}
      <div className="glass-panel rounded-3xl p-6 space-y-4">
        
        {/* Filter bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            {['ALL', 'PAID', 'SENT', 'OVERDUE'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  statusFilter === st ? 'bg-indigo-600 text-white' : 'bg-slate-800/80 text-slate-400 hover:text-white'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search invoice or customer..."
              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
            />
          </div>
        </div>

        {/* Invoices Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/80 text-slate-400 uppercase text-[10px] font-bold border-b border-slate-800">
              <tr>
                <th className="p-3.5">Invoice No.</th>
                <th className="p-3.5">Customer</th>
                <th className="p-3.5">Issue Date</th>
                <th className="p-3.5">Subtotal</th>
                <th className="p-3.5">Tax (8%)</th>
                <th className="p-3.5">Total Due</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredInvoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-3.5 font-mono font-bold text-indigo-400">{inv.invoiceNumber}</td>
                  <td className="p-3.5">
                    <div className="font-bold text-white">{inv.customerName}</div>
                    <div className="text-[10px] text-slate-400">{inv.customerEmail}</div>
                  </td>
                  <td className="p-3.5">{formatDate(inv.issueDate)}</td>
                  <td className="p-3.5">{formatCurrency(inv.amountSubtotal)}</td>
                  <td className="p-3.5 text-slate-400">{formatCurrency(inv.taxAmount)}</td>
                  <td className="p-3.5 font-extrabold text-emerald-400">{formatCurrency(inv.totalAmount)}</td>
                  <td className="p-3.5">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getStatusBadgeColor(inv.status)}`}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="p-3.5 text-right space-x-2">
                    <button
                      onClick={() => setSelectedInvoice(inv)}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors"
                    >
                      View Invoice
                    </button>
                    {inv.status !== 'PAID' && (
                      <button
                        onClick={() => handlePayInvoice(inv.id)}
                        className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-slate-950 transition-colors"
                      >
                        Mark Paid
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

      {/* PRINTABLE INVOICE MODAL */}
      {selectedInvoice && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-3xl p-8 space-y-6 shadow-2xl animate-in zoom-in-95 my-8">
            
            {/* Action Bar (Top) */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 no-print">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-400" />
                <span className="text-sm font-bold text-white">Invoice Document Viewer</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" /> Print / PDF
                </button>
                <button onClick={() => setSelectedInvoice(null)} className="text-slate-400 hover:text-white p-1">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Formal Invoice Letterhead */}
            <div className="space-y-6 bg-slate-950/80 p-6 rounded-2xl border border-slate-800">
              
              <div className="flex justify-between items-start border-b border-slate-800 pb-6">
                <div>
                  <div className="text-2xl font-black text-white">Nexus<span className="text-indigo-400">Ops</span></div>
                  <div className="text-xs text-slate-400 mt-1">Enterprise Operations & Booking Inc.</div>
                  <div className="text-[11px] text-slate-500">Tax ID: US-948201948</div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-mono font-bold text-indigo-400 uppercase">Tax Invoice</div>
                  <div className="text-lg font-mono font-black text-white">{selectedInvoice.invoiceNumber}</div>
                  <div className="text-xs text-slate-400 mt-1">Issued: {formatDate(selectedInvoice.issueDate)}</div>
                </div>
              </div>

              {/* Bill To */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Billed To:</span>
                  <div className="font-bold text-white text-sm mt-0.5">{selectedInvoice.customerName}</div>
                  <div className="text-slate-400">{selectedInvoice.customerEmail}</div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Payment Status:</span>
                  <div className={`text-sm font-black mt-0.5 ${selectedInvoice.status === 'PAID' ? 'text-emerald-400' : 'text-amber-400'}`}>
                    ● {selectedInvoice.status}
                  </div>
                  {selectedInvoice.paidAt && (
                    <div className="text-[10px] text-slate-500">Paid on: {formatDate(selectedInvoice.paidAt.split('T')[0])}</div>
                  )}
                </div>
              </div>

              {/* Items Table */}
              <table className="w-full text-xs text-left">
                <thead className="border-b border-slate-800 text-slate-400 uppercase text-[10px]">
                  <tr>
                    <th className="py-2">Item Description</th>
                    <th className="py-2 text-center">Qty</th>
                    <th className="py-2 text-right">Unit Price</th>
                    <th className="py-2 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40">
                  {selectedInvoice.items.map((item) => (
                    <tr key={item.id}>
                      <td className="py-2.5 text-white font-medium">{item.description}</td>
                      <td className="py-2.5 text-center text-slate-400">{item.quantity}</td>
                      <td className="py-2.5 text-right text-slate-400">{formatCurrency(item.unitPrice)}</td>
                      <td className="py-2.5 text-right font-bold text-slate-200">{formatCurrency(item.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Totals Breakdown */}
              <div className="border-t border-slate-800 pt-3 space-y-1.5 text-xs text-right ml-auto max-w-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Subtotal:</span>
                  <span>{formatCurrency(selectedInvoice.amountSubtotal)}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Tax (8%):</span>
                  <span>{formatCurrency(selectedInvoice.taxAmount)}</span>
                </div>
                <div className="flex justify-between text-sm font-black text-white pt-2 border-t border-slate-800">
                  <span>Total Amount:</span>
                  <span className="text-emerald-400">{formatCurrency(selectedInvoice.totalAmount)}</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};
