import React, { use } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { toast } from "react-toastify";

const MyProfile = () => {
  const { user } = use(AuthContext);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
        <div className="text-xl font-semibold text-gray-600">
          Please log in to view your profile.
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl overflow-hidden transform transition duration-500 hover:shadow-2xl">
        <div className="h-28 bg-teal-600 relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 top-1/2 mt-4">
            <img
              className="w-32 h-32 object-cover rounded-full border-4 border-white shadow-lg"
              src={user.photoURL}
              alt={"User Profile"}
            />
          </div>
        </div>

        <div className="pt-20 pb-8 px-8 text-center">
          <h2 className="text-3xl font-extrabold text-teal-800 mb-2">
            {user.displayName || "User Name Not Set"}
          </h2>
          <p className="text-lg text-gray-500 mb-6 font-medium">{user.email}</p>

          <div className="border-t border-gray-200 pt-6 space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg text-left">
              <div className="flex justify-between items-center text-sm font-medium text-gray-600">
                <span>Account Status:</span>
                <span className="text-teal-600 font-bold">Active</span>
              </div>
              <div className="flex justify-between items-center text-sm font-medium text-gray-600 mt-2">
                <span>Member Since:</span>
                <span className="text-teal-600 font-bold">Jan 2024</span>
              </div>
            </div>

            <button className="w-full py-3 text-lg font-bold bg-teal-600 text-white rounded-xl shadow-lg hover:bg-teal-700 transition duration-300 transform hover:scale-[1.01] cursor-pointer">
              Update Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
