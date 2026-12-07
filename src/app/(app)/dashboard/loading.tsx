export function DashboardSkeleton() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 animate-pulse">
      <div className="h-32 rounded-2xl border border-white/10 bg-[#111111]" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="h-28 rounded-2xl border border-white/10 bg-[#111111]" />
        <div className="h-28 rounded-2xl border border-white/10 bg-[#111111]" />
        <div className="h-28 rounded-2xl border border-white/10 bg-[#111111]" />
        <div className="h-28 rounded-2xl border border-white/10 bg-[#111111]" />
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="h-72 rounded-2xl border border-white/10 bg-[#111111] lg:col-span-7" />
        <div className="h-72 rounded-2xl border border-white/10 bg-[#111111] lg:col-span-5" />
      </div>
    </div>
  );
}

export default function DashboardLoading() {
  return <DashboardSkeleton />;
}
