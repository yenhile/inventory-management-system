import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { api } from './services/api';

type HealthResponse = {
  status: string;
  message: string;
  database?: string;
};

const inventoryRows = [
  { sku: 'SKU-1001', name: 'Barcode Scanner', category: 'Hardware', quantity: 42, status: 'In stock' },
  { sku: 'SKU-2034', name: 'Shipping Labels', category: 'Consumables', quantity: 18, status: 'Reorder' },
  { sku: 'SKU-3188', name: 'Safety Gloves', category: 'Warehouse', quantity: 76, status: 'In stock' },
  { sku: 'SKU-4410', name: 'Packing Tape', category: 'Consumables', quantity: 9, status: 'Low stock' },
];

function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadHealth = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await api.get<HealthResponse>('/health');
      setHealth(response.data);
    } catch (requestError) {
      if (axios.isAxiosError<HealthResponse>(requestError) && requestError.response) {
        setHealth(requestError.response.data);
        setError(requestError.response.data.message);
        return;
      }

      setHealth(null);
      setError('Backend is unreachable');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadHealth();
  }, []);

  const databaseConnected = health?.database === 'connected';
  const statusLabel = loading ? 'Checking' : databaseConnected ? 'Connected' : 'Attention needed';
  const statusClass = useMemo(() => {
    if (loading) return 'border-sky-200 bg-sky-50 text-sky-800';
    if (databaseConnected) return 'border-emerald-200 bg-emerald-50 text-emerald-800';
    return 'border-rose-200 bg-rose-50 text-rose-800';
  }, [databaseConnected, loading]);

  return (
    <main className="min-h-screen bg-[#f4f7fb] text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div>
            <p className="text-sm font-medium text-teal-700">Inventory Management</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-normal text-slate-950">Operations Dashboard</h1>
          </div>
          <button
            type="button"
            onClick={() => void loadHealth()}
            className="h-10 rounded-md bg-slate-950 px-4 text-sm font-medium text-white transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
          >
            Refresh Status
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-6 lg:px-8">
        <section className={`mb-6 rounded-md border px-4 py-3 ${statusClass}`}>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-semibold">{statusLabel}</p>
            <p className="text-sm">{error ?? health?.message ?? 'Backend status pending'}</p>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {[
            { label: 'Products', value: '145', accent: 'bg-teal-600' },
            { label: 'Stock Alerts', value: '7', accent: 'bg-amber-500' },
            { label: 'Transactions Today', value: '32', accent: 'bg-indigo-600' },
          ].map((metric) => (
            <article key={metric.label} className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
              <div className={`mb-4 h-1.5 w-12 rounded-full ${metric.accent}`} />
              <p className="text-sm font-medium text-slate-500">{metric.label}</p>
              <p className="mt-2 text-3xl font-semibold tracking-normal text-slate-950">{metric.value}</p>
            </article>
          ))}
        </section>

        <section className="mt-6 overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="text-base font-semibold text-slate-950">Current Stock</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-5 py-3 font-semibold">SKU</th>
                  <th className="px-5 py-3 font-semibold">Product</th>
                  <th className="px-5 py-3 font-semibold">Category</th>
                  <th className="px-5 py-3 font-semibold">Quantity</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {inventoryRows.map((row) => (
                  <tr key={row.sku} className="hover:bg-slate-50">
                    <td className="px-5 py-4 font-medium text-slate-950">{row.sku}</td>
                    <td className="px-5 py-4 text-slate-700">{row.name}</td>
                    <td className="px-5 py-4 text-slate-700">{row.category}</td>
                    <td className="px-5 py-4 text-slate-700">{row.quantity}</td>
                    <td className="px-5 py-4">
                      <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700">
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}

export default App;
