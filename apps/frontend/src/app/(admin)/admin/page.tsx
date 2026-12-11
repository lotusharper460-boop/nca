import { getPublicPlatformConfig } from '@/lib/api-client';

export default async function AdminDashboardPage() {
  const config = await getPublicPlatformConfig();

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">NCA Admin Control Panel</h1>
        <p className="text-sm text-gray-400">
          Demo view of platform settings. No changes or moderation actions are performed.
        </p>
      </div>

      <section className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-3">
        <h2 className="font-bold text-lg text-white">
          Monetization &amp; Policy Feature Switches
        </h2>
        <p className="text-xs text-gray-400">
          Example feature settings are shown below. Controls are read-only in this demo.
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
