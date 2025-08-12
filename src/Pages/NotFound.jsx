import React from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";


const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-100 via-white to-gray-100 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-lg bg-white shadow-xl rounded-2xl p-10 border border-gray-200"
      >
        <h1 className="text-6xl font-bold text-blue-600 mb-4">404</h1>
        <p className="text-xl font-semibold text-gray-800 mb-2">
          Oops! Page Not Found
        </p>
        <p className="text-gray-600 mb-6">
          The page you're looking for might have been moved or deleted.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-white bg-blue-600 hover:bg-blue-700 px-5 py-2.5 rounded-full shadow transition"
        >
          ← Go to Homepage
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFound;
