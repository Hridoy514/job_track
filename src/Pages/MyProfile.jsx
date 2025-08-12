import React from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { useNavigate } from "react-router";
import { auth } from "../firebase.init";

const MyProfile = () => {
  const [user, loading] = useAuthState(auth);
  const navigate = useNavigate();

  if (loading) return (
    <p className="text-center mt-10">
      <span className="loading loading-dots loading-xs"></span>
      <span className="loading loading-dots loading-sm"></span>
      <span className="loading loading-dots loading-md"></span>
      <span className="loading loading-dots loading-lg"></span>
      <span className="loading loading-dots loading-xl"></span>
    </p>
  );

  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <div className="min-h-screen pt-30 bg-gray-50 flex flex-col items-center">
      <div className="bg-white shadow-md rounded-xl p-8 w-full max-w-md text-center">
        <img
          src={
            user.photoURL ||
            "https://i.ibb.co.com/B2Rctwb3/undraw-finance-guy-avatar-vhop.png"
          }
          alt=""
          className="w-28 h-28 mx-auto rounded-full border-4 border-blue-500 mb-4"
        />
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">
          {user.displayName || "No Name"}
        </h2>
        <p className="text-gray-600 mb-1">
          <strong>Email:</strong> {user.email}
        </p>
        <p className="text-gray-600 mt-2 text-sm">
          <strong>Last Login:</strong>{" "}
          {new Date(user.metadata.lastSignInTime).toLocaleString()}
        </p>
        <p className="text-gray-600 text-sm">
          <strong>Account Created:</strong>{" "}
          {new Date(user.metadata.creationTime).toLocaleString()}
        </p>
      </div>
    </div>
  );
};

export default MyProfile;
