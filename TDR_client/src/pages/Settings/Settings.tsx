

export default function Settings() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Settings</h1>

      <div className="bg-white p-6 rounded-xl shadow max-w-lg space-y-6">

        {/* Change Password */}
        <div>
          <h2 className="font-semibold mb-2">Change Password</h2>

          <input
            type="password"
            placeholder="Current Password"
            className="w-full mb-2 px-3 py-2 border rounded-lg"
          />

          <input
            type="password"
            placeholder="New Password"
            className="w-full mb-2 px-3 py-2 border rounded-lg"
          />

          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full mb-2 px-3 py-2 border rounded-lg"
          />

          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            Update Password
          </button>
        </div>

        {/* Theme Toggle (Demo) */}
        <div>
          <h2 className="font-semibold mb-2">Appearance</h2>

          <button className="bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300">
            Toggle Dark Mode 🌙
          </button>
        </div>

      </div>
    </div>
  );
}