export default function Dashboard() {
  return (
    <div className="space-y-6">

      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-gray-500">Overview of your application</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="text-sm text-gray-500">Total Users</h2>
          <p className="text-2xl font-bold">1,250</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="text-sm text-gray-500">Active Sessions</h2>
          <p className="text-2xl font-bold">320</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="text-sm text-gray-500">Revenue</h2>
          <p className="text-2xl font-bold">₹45,000</p>
        </div>

      </div>

      {/* Recent Activity */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>

        <ul className="space-y-3 text-sm">
          <li className="border-b pb-2">✅ User registered</li>
          <li className="border-b pb-2">🔑 Password changed</li>
          <li className="border-b pb-2">📦 New order created</li>
        </ul>
      </div>

    </div>
  );
}