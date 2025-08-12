import { getAuth, sendPasswordResetEmail } from "firebase/auth";
import { useLocation} from "react-router";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";

const ForgotPassword = () => {
  const auth = getAuth();
  const location = useLocation();

  const [email, setEmail] = useState("");

  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
    }
  }, [location]);

  const handleReset = async (e) => {
    e.preventDefault();

    if (!email) return toast("Please enter your email");

    try {
      await sendPasswordResetEmail(auth, email);
      toast("Reset link sent! Check your email.");
      window.location.href = "https://mail.google.com";
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto my-43 p-6 border rounded shadow">
      <h2 className="text-xl font-bold mb-4">Reset Your Password</h2>
      <form onSubmit={handleReset}>
        <input
          type="email"
          placeholder="Your email"
          className="border px-3 py-2 w-full mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded w-full"
        >
          Reset Password
        </button>
      </form>
    </div>
  );
};

export default ForgotPassword;
