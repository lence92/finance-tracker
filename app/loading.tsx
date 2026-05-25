// loading — Server Component

export default async function DashboardLoading() {
  return (
    <div className="p-6 space-y-8 animate-pulse">
      {/* Header skeleton */}
      <div>
        <div className="h-8 w-40 bg-gray-200 rounded" />
        <div className="h-4 w-56 bg-gray-100 rounded mt-2" />
      </div>

      {/* Cards skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-white rounded-xl border border-gray-200 p-6 flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-gray-100 rounded-lg" />
            <div className="space-y-2">
              <div className="h-3 w-20 bg-gray-100 rounded" />
              <div className="h-6 w-28 bg-gray-200 rounded" />
            </div>
          </div>
        ))}
      </div>

      {/* Charts skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6 h-72" />
        <div className="bg-white rounded-xl border border-gray-200 p-6 h-72" />
      </div>
    </div>
  );
}
