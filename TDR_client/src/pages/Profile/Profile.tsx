

export default function Profile() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Profile</h1>

      <div className="bg-white p-6 rounded-xl shadow max-w-lg">
        
        {/* Profile Image */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center text-xl font-bold">
            U
          </div>
          <div>
            <h2 className="text-lg font-semibold">User Name</h2>
            <p className="text-sm text-gray-500">user@email.com</p>
          </div>
        </div>

        {/* Info */}
        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-500">Full Name</label>
            <input
              type="text"
              defaultValue="User Name"
              className="w-full mt-1 px-3 py-2 border rounded-lg"
            />
          </div>

          <div>
            <label className="text-sm text-gray-500">Email</label>
            <input
              type="email"
              defaultValue="user@email.com"
              className="w-full mt-1 px-3 py-2 border rounded-lg"
            />
          </div>

          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            Update Profile
          </button>
        </div>
      </div>
    </div>
  );
}