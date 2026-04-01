"use client";

import { useAnalyticsSummary, useModuleSummary } from "@/lib/query/hooks";
import StatCard from "@/components/admin/StatCard";
import LoadingSpinner from "@/components/admin/LoadingSpinner";
import PageHeader from "@/components/admin/PageHeader";

export default function DashboardPage() {
  const { data: analytics, isLoading: analyticsLoading } = useAnalyticsSummary();
  const { data: modules, isLoading: modulesLoading } = useModuleSummary();

  if (analyticsLoading || modulesLoading) return <LoadingSpinner className="py-32" />;

  return (
    <div>
      <PageHeader title="Dashboard" />

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
          label="Total Visits"
          value={analytics?.totalVisits || 0}
        />
        <StatCard
          icon={<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0112 19.5c-1.04 0-2.062-.086-3.064-.252M15 19.128v.106A12.318 12.318 0 0012 19.5a12.37 12.37 0 01-3-.383" /></svg>}
          label="Unique Visitors"
          value={analytics?.uniqueVisitors || 0}
          color="text-blue-600"
        />
        <StatCard
          icon={<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3" /></svg>}
          label="Revisits"
          value={analytics?.revisits || 0}
          color="text-amber-600"
        />
        <StatCard
          icon={<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
          label="Today's Visits"
          value={analytics?.todayVisits || 0}
          color="text-green-600"
        />
      </div>

      {/* Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Top Countries */}
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Top Countries</h3>
          <div className="space-y-3">
            {(analytics?.topCountries || []).slice(0, 10).map((c, i) => (
              <div key={c.countryCode} className="flex items-center justify-between text-sm">
                <span className="text-gray-600">
                  <span className="text-gray-400 mr-2">{i + 1}.</span>
                  {c.country}
                </span>
                <span className="font-medium text-gray-900">{c.count.toLocaleString()}</span>
              </div>
            ))}
            {(!analytics?.topCountries || analytics.topCountries.length === 0) && (
              <p className="text-sm text-gray-400">No data yet</p>
            )}
          </div>
        </div>

        {/* Top Pages */}
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Top Pages</h3>
          <div className="space-y-3">
            {(analytics?.topPages || []).slice(0, 10).map((p) => (
              <div key={p.page} className="flex items-center justify-between text-sm">
                <span className="text-gray-600 truncate mr-4">{p.page}</span>
                <span className="font-medium text-gray-900">{p.count.toLocaleString()}</span>
              </div>
            ))}
            {(!analytics?.topPages || analytics.topPages.length === 0) && (
              <p className="text-sm text-gray-400">No data yet</p>
            )}
          </div>
        </div>
      </div>

      {/* Recent Visits */}
      <div className="bg-white rounded-xl border border-gray-100 p-6 mb-8">
        <h3 className="font-semibold text-gray-900 mb-4">Recent Visits</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-2 text-xs font-semibold text-gray-500 uppercase">Time</th>
                <th className="text-left py-2 text-xs font-semibold text-gray-500 uppercase">Page</th>
                <th className="text-left py-2 text-xs font-semibold text-gray-500 uppercase">City</th>
                <th className="text-left py-2 text-xs font-semibold text-gray-500 uppercase">Country</th>
              </tr>
            </thead>
            <tbody>
              {(analytics?.recentVisits || []).slice(0, 20).map((v, i) => (
                <tr key={`${v.visitId}-${i}`} className="border-b border-gray-50">
                  <td className="py-2 text-gray-500">{new Date(v.createdAt).toLocaleString()}</td>
                  <td className="py-2 text-gray-700">{v.page}</td>
                  <td className="py-2 text-gray-600">{v.city}</td>
                  <td className="py-2 text-gray-600">{v.country}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {(!analytics?.recentVisits || analytics.recentVisits.length === 0) && (
            <p className="text-sm text-gray-400 text-center py-6">No visits recorded yet</p>
          )}
        </div>
      </div>

      {/* Module Summary */}
      {modules && (
        <div>
          <h3 className="font-semibold text-gray-900 mb-4">Content Summary</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              { label: "Offerings", value: modules.totalOfferings, home: modules.homePageOfferings },
              { label: "Ceremonies", value: modules.totalCeremonies, home: modules.homePageCeremonies },
              { label: "Gallery Images", value: modules.totalGalleryImages, home: modules.homePageGalleryImages },
              { label: "Festivals", value: modules.totalFestivals },
              { label: "Leads", value: modules.totalLeads },
            ].map((m) => (
              <div key={m.label} className="bg-white rounded-xl border border-gray-100 p-4">
                <p className="text-xs text-gray-500">{m.label}</p>
                <p className="text-xl font-bold text-gray-900 mt-1">{m.value}</p>
                {m.home !== undefined && (
                  <p className="text-xs text-gray-400 mt-1">{m.home} on home page</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
