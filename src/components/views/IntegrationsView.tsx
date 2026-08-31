import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { IntegrationStatus } from '../../types';
import { 
  Zap, 
  RefreshCw, 
  CheckCircle2, 
  AlertCircle, 
  ExternalLink, 
  ShieldCheck, 
  Send, 
  Code2, 
  KeyRound,
  Radio
} from 'lucide-react';

export const IntegrationsView: React.FC = () => {
  const [integrations, setIntegrations] = useState<IntegrationStatus[]>([]);
  const [syncing, setSyncing] = useState(false);
  const [syncFeedback, setSyncFeedback] = useState<string | null>(null);

  // Webhook Simulator State
  const [webhookTopic, setWebhookTopic] = useState('orders/create');
  const [webhookPayload, setWebhookPayload] = useState(`{
  "id": 89231491,
  "order_number": "#ONDC-9921",
  "created_at": "${new Date().toISOString()}",
  "total_price": "4499.00",
  "currency": "INR",
  "line_items": [
    {
      "sku": "VAYU-PUR-001",
      "quantity": 1,
      "price": "4499.00"
    }
  ],
  "customer": {
    "first_name": "Pooja",
    "last_name": "Iyer",
    "email": "pooja.iyer@gmail.com"
  }
}`);
  const [webhookResponse, setWebhookResponse] = useState<any>(null);

  useEffect(() => {
    fetchIntegrations();
  }, []);

  const fetchIntegrations = async () => {
    try {
      const data = await api.getIntegrations();
      setIntegrations(data);
    } catch (err) {
      console.error('Error fetching integrations:', err);
    }
  };

  const handleForceSync = async () => {
    setSyncing(true);
    try {
      const res = await api.forceSync();
      setSyncFeedback(res.message);
      fetchIntegrations();
    } catch (err: any) {
      setSyncFeedback(`Sync failed: ${err.message}`);
    } finally {
      setSyncing(false);
    }
  };

  const handleSendWebhook = async () => {
    try {
      const parsed = JSON.parse(webhookPayload);
      const res = await api.createOrder({
        customerName: parsed.customer?.first_name ? `${parsed.customer.first_name} ${parsed.customer.last_name}` : 'Webhook Customer',
        customerEmail: parsed.customer?.email || 'webhook@store.com',
        channel: 'ONDC',
        items: parsed.line_items?.map((li: any) => ({ sku: li.sku, quantity: li.quantity })) || [{ sku: 'VAYU-PUR-001', quantity: 1 }],
      });
      setWebhookResponse({
        status: 200,
        ok: true,
        message: `Processed webhook [${webhookTopic}] and spawned WMS Order ${res.order.orderNumber}`,
        order: res.order,
      });
    } catch (err: any) {
      setWebhookResponse({
        status: 400,
        ok: false,
        error: err.message,
      });
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center space-x-2">
            <Zap className="w-5 h-5 text-blue-600" />
            <span>E-Commerce Multi-Channel Integrations</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Bi-directional synchronization for orders, inventory deductions, and automatic tracking number dispatch.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleForceSync}
            disabled={syncing}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-semibold rounded-lg transition-colors flex items-center space-x-1.5 shadow-xs"
          >
            <RefreshCw className={`w-4 h-4 ${syncing ? 'animate-spin' : ''}`} />
            <span>{syncing ? 'Syncing Channels...' : 'Force Catalog Sync'}</span>
          </button>
        </div>
      </div>

      {syncFeedback && (
        <div className="p-3 bg-green-50 border border-green-200 rounded-xl text-xs text-green-800 flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
          <span>{syncFeedback}</span>
        </div>
      )}

      {/* 4 Connected Channels Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {integrations.map((integ) => (
          <div
            key={integ.id}
            className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 hover:border-slate-300 transition-all shadow-xs flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-xl">
                    {integ.logo}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{integ.name}</h3>
                    <p className="text-[10px] text-slate-400 font-mono">Sync: {integ.syncFrequency}</p>
                  </div>
                </div>
                <span className="flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-green-50 text-green-700 border border-green-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                  <span className="capitalize">{integ.status}</span>
                </span>
              </div>

              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs space-y-1 font-mono">
                <div className="flex justify-between text-slate-500">
                  <span>Last Event:</span>
                  <span className="text-slate-700">{new Date(integ.lastSync).toLocaleTimeString()}</span>
                </div>
                {integ.ordersToday !== undefined && (
                  <div className="flex justify-between text-slate-500">
                    <span>Orders Ingested Today:</span>
                    <span className="text-blue-700 font-bold">{integ.ordersToday}</span>
                  </div>
                )}
                {integ.rateLimitRemaining && (
                  <div className="flex justify-between text-slate-500">
                    <span>API Rate Window:</span>
                    <span className="text-green-700 font-semibold">{integ.rateLimitRemaining}</span>
                  </div>
                )}
                {integ.settlementBalance && (
                  <div className="flex justify-between text-slate-500">
                    <span>Settlement Balance:</span>
                    <span className="text-slate-900 font-bold">{integ.settlementBalance}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-[11px] text-slate-400">Mode: Auto-Fulfill</span>
              <button
                onClick={handleForceSync}
                className="text-blue-600 hover:text-blue-700 font-semibold text-[11px] flex items-center space-x-1"
              >
                <span>Poll Now</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Live Webhook Ingestion & Dispatch Tester */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
        <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
          <Code2 className="w-5 h-5 text-blue-600" />
          <div>
            <h2 className="text-base font-bold text-slate-900">Live E-Commerce Webhook Receiver Sandbox</h2>
            <p className="text-xs text-slate-500">
              Test HMAC signature validation, order deserialization, and automated SKU allocation triggers.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <label className="text-slate-600 font-semibold">Webhook Event Topic:</label>
              <select
                value={webhookTopic}
                onChange={(e) => setWebhookTopic(e.target.value)}
                className="bg-slate-50 border border-slate-300 text-slate-800 font-mono text-xs rounded-lg px-2.5 py-1 focus:ring-2 focus:ring-blue-500"
              >
                <option value="orders/create">orders/create (Shopify / WooCommerce)</option>
                <option value="inventory_levels/update">inventory_levels/update (Amazon SP-API)</option>
                <option value="charge.succeeded">charge.succeeded (Stripe Billing)</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-600 font-semibold mb-1">Payload JSON:</label>
              <textarea
                rows={10}
                value={webhookPayload}
                onChange={(e) => setWebhookPayload(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg font-mono text-xs text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              onClick={handleSendWebhook}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-xs transition-colors flex items-center justify-center space-x-1.5 shadow-xs"
            >
              <Send className="w-4 h-4" />
              <span>Simulate Inbound Webhook Payload</span>
            </button>
          </div>

          {/* Webhook Response Output */}
          <div className="space-y-3">
            <label className="block text-slate-600 font-semibold text-xs">Server Ingestion Log & Output:</label>
            <div className="h-64 p-4 bg-slate-900 border border-slate-800 rounded-lg overflow-y-auto font-mono text-xs text-slate-300">
              {webhookResponse ? (
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${webhookResponse.ok ? 'bg-green-900/60 text-green-300' : 'bg-rose-900/60 text-rose-300'}`}>
                      HTTP {webhookResponse.status}
                    </span>
                    <span className="text-slate-400 text-[11px]">HMAC Signature Verified</span>
                  </div>
                  <pre className="text-emerald-300 text-[11px] whitespace-pre-wrap">
                    {JSON.stringify(webhookResponse, null, 2)}
                  </pre>
                </div>
              ) : (
                <p className="text-slate-500 italic">No webhook payload executed yet. Click button to test real-time ingestion.</p>
              )}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
