export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
      <div className="w-10 h-10 rounded-full border-4 border-amber-200 border-t-amber-600 animate-spin mb-3" />
      <p className="text-xs font-bold uppercase tracking-widest text-slate-600">
        Cargando sección...
      </p>
    </div>
  );
}
