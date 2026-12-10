import { getPublicPlatformConfig } from '@/lib/api-client';

export default async function AdminDashboardPage() {
  const config = await getPublicPlatformConfig();

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">NCA Admin Control Panel</h1>
        <p className="text-sm text-gray-400">
          Role-scoped controls for Super Admin, Moderator, and Finance.
        </p>
      </div>

      <section className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-3">
        <h2 className="font-bold text-lg text-white">
          Monetization &amp; Policy Feature Switches
        </h2>
        <p className="text-xs text-gray-400">
          Phase 0 defaults all revenue switches to OFF. Super Admin can toggle
          any switch via <code className="text-gray-200 bg-gray-800 px-1.5 py-0.5 rounded">PATCH /api/v1/settings/features/:key</code>.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {Object.entries(config.features).map(([key, enabled]) => (
            <div
              key={key}
              className="flex items-center justify-between border border-gray-800 bg-gray-950/50 rounded-lg px-3 py-2 text-sm"
            >
              <span className="font-mono text-xs text-gray-200">{key}</span>
              <span
                className={`px-2 py-0.5 rounded text-xs font-semibold ${
                  enabled
                    ? 'bg-green-900/50 text-green-300 border border-green-700/50'
                    : 'bg-gray-800 text-gray-400'
                }`}
              >
                {enabled ? 'ON' : 'OFF'}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
