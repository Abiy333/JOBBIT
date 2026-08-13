import { getJobApplications, getDueFollowUps } from '@/server/queries/applications';
import ApplicationForm from '@/components/applications/ApplicationForm';
import ApplicationList from '@/components/applications/ApplicationList';

export const dynamic = 'force-dynamic';

export default async function ApplicationsPage() {
  const [allApplications, dueFollowUps] = await Promise.all([
    getJobApplications(),
    getDueFollowUps(),
  ]);

  return (
    <main className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header Section */}
<header className="flex flex-col md:flex-row md:items-center md:justify-between pb-6 border-b border-gray-200/80">
  <div>
    <h1 className="text-2xl font-extrabold tracking-tight text-gray-950 flex items-center gap-2">
      <span className="bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
        Job Search
      </span> </h1>
    <p className="text-sm text-gray-500 mt-1 font-normal">
      Track applications, set reminders, and craft quick follow-ups.
    </p>
  </div>
  
  {/* Minimalist Live Indicator Badge */}
  <div className="mt-3 md:mt-0 flex items-center gap-2 self-start md:self-auto bg-gray-100/80 px-3 py-1.5 rounded-full border border-gray-200/60">
    <span className="relative flex h-2 w-2">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
    </span>
    <span className="text-xs font-semibold text-gray-600 tracking-wide uppercase">Local Database Active</span>
  </div>
</header>

        {/* Top Grid: Input Form + Due Alerts Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ApplicationForm />
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 h-fit space-y-3">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center justify-between">
              Follow-ups Due 
              <span className="bg-amber-100 text-amber-800 text-xs px-2.5 py-0.5 rounded-full font-bold">
                {dueFollowUps.length}
              </span>
            </h2>
            
            {dueFollowUps.length === 0 ? (
              <p className="text-sm text-gray-500 italic">No pending follow-ups for today!</p>
            ) : (
              <ul className="space-y-2 text-sm">
                {dueFollowUps.map((app) => (
                  <li key={app.id} className="p-2 bg-amber-50 rounded border border-amber-200 flex justify-between items-center">
                    <div>
                      <p className="font-semibold text-gray-900">{app.companyName}</p>
                      <p className="text-xs text-gray-600">{app.roleTitle}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Applications List */}
        <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Tracked Applications</h2>
          <ApplicationList initialApplications={allApplications} />
        </section>

      </div>
    </main>
  );
}