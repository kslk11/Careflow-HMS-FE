const STATUS_COLORS = {
  Admitted: "bg-blue-100 text-blue-700",
  Discharged: "bg-green-100 text-green-700",
  OPD: "bg-yellow-100 text-yellow-700",
  ICU: "bg-red-100 text-red-700",
};

const RECENT_PATIENTS = [
  { id: "P-001", name: "Alice Johnson", age: 34, department: "Cardiology", status: "Admitted", date: "Jun 24, 2026" },
  { id: "P-002", name: "Bob Martinez", age: 52, department: "Orthopedics", status: "Discharged", date: "Jun 23, 2026" },
  { id: "P-003", name: "Carol Williams", age: 28, department: "Pediatrics", status: "OPD", date: "Jun 23, 2026" },
  { id: "P-004", name: "David Lee", age: 61, department: "Neurology", status: "Admitted", date: "Jun 22, 2026" },
  { id: "P-005", name: "Eva Green", age: 45, department: "Oncology", status: "ICU", date: "Jun 22, 2026" },
];

const UPCOMING_APPOINTMENTS = [
  { time: "09:00 AM", patient: "John Doe", doctor: "Dr. Smith", type: "Consultation" },
  { time: "10:30 AM", patient: "Mary Clark", doctor: "Dr. Patel", type: "Follow-up" },
  { time: "11:00 AM", patient: "Sam Wilson", doctor: "Dr. Kim", type: "Procedure" },
  { time: "02:00 PM", patient: "Nina Roy", doctor: "Dr. Smith", type: "Consultation" },
];

function StatCard({ title, value, change, positive, icon, color }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
          <p className={`text-sm mt-2 font-medium ${positive ? "text-green-600" : "text-red-500"}`}>
            {change} <span className="text-gray-400 font-normal">vs last month</span>
          </p>
        </div>
        <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Overview</h2>
        <p className="text-gray-500 text-sm mt-0.5">Welcome back — here's what's happening today.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Total Patients"
          value="1,284"
          change="+12%"
          positive
          color="bg-blue-50"
          icon={
            <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          }
        />
        <StatCard
          title="Doctors on Duty"
          value="48"
          change="+3"
          positive
          color="bg-green-50"
          icon={
            <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          }
        />
        <StatCard
          title="Appointments Today"
          value="136"
          change="+8%"
          positive
          color="bg-indigo-50"
          icon={
            <svg className="w-6 h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          }
        />
        <StatCard
          title="Beds Available"
          value="34"
          change="-5"
          positive={false}
          color="bg-orange-50"
          icon={
            <svg className="w-6 h-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          }
        />
      </div>

      {/* Bottom grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent Patients */}
        <div className="xl:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold text-gray-800">Recent Patients</h3>
            <button className="text-sm text-indigo-600 hover:underline font-medium">View all</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-400 border-b border-gray-100">
                  <th className="px-6 py-3 font-medium">ID</th>
                  <th className="px-6 py-3 font-medium">Name</th>
                  <th className="px-6 py-3 font-medium">Age</th>
                  <th className="px-6 py-3 font-medium">Department</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {RECENT_PATIENTS.map(p => (
                  <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-3 text-gray-400 font-mono text-xs">{p.id}</td>
                    <td className="px-6 py-3 font-medium text-gray-800">{p.name}</td>
                    <td className="px-6 py-3 text-gray-500">{p.age}</td>
                    <td className="px-6 py-3 text-gray-500">{p.department}</td>
                    <td className="px-6 py-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${STATUS_COLORS[p.status]}`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-gray-400 text-xs">{p.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Today's Appointments */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold text-gray-800">Today's Appointments</h3>
            <button className="text-sm text-indigo-600 hover:underline font-medium">View all</button>
          </div>
          <div className="divide-y divide-gray-50">
            {UPCOMING_APPOINTMENTS.map((apt, i) => (
              <div key={i} className="px-6 py-3.5 flex gap-4 items-start">
                <div className="text-xs font-semibold text-indigo-600 w-20 shrink-0 mt-0.5">{apt.time}</div>
                <div>
                  <p className="text-sm font-medium text-gray-800">{apt.patient}</p>
                  <p className="text-xs text-gray-400">{apt.doctor} · {apt.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
