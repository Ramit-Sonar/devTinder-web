
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router";
import { useState } from "react";

const Login = () => {
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/login`,
        {
          emailId,
          password,
        },
        {
          withCredentials: true,
        }
      );

      dispatch(addUser(res.data.data));

      navigate("/feed", { replace: true });

    } catch (error) {
      if (!error.response) {
        setError("Unable to connect to server. Please try again later.");
      } else if (error.response.status === 401) {
        setError("Invalid email or password.");
      } else {
        setError(
          typeof error.response.data === "object"
            ? error.response.data?.message || "Something went wrong. Please try again."
            : "Login service is temporarily unavailable. Please try again later."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[calc(100vh-64px)] bg-gradient-to-br from-base-200 via-base-100 to-primary/20 px-4 py-6">
      <div className="card bg-base-100 w-full max-w-sm shadow-2xl border border-base-300/50 rounded-3xl">
        <div className="card-body p-6 gap-3">

          <div className="text-center mb-1">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary text-primary-content shadow-lg mb-2">
              <span className="text-2xl font-extrabold">d</span>
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight">
              dev<span className="text-primary">Tinder</span>
            </h2>

            <p className="text-base-content/60 mt-1 text-sm">
              Welcome back! Let's connect.
            </p>
          </div>

          <form onSubmit={handleLogin}>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-sm">
                Email Address
              </legend>

              <input
                type="email"
                value={emailId}
                onChange={(e) => setEmailId(e.target.value)}
                placeholder="you@example.com"
                className="input input-bordered w-full rounded-xl"
                required
              />
            </fieldset>

            <fieldset className="fieldset">
              <legend className="fieldset-legend text-sm">
                Password
              </legend>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="input input-bordered w-full rounded-xl"
                required
              />
            </fieldset>

            {error && (
              <p className="text-red-600 text-sm mt-3" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full rounded-xl mt-4"
            >
              {loading ? "Logging in..." : "Login →"}
            </button>
          </form>

          <p className="text-center text-sm text-base-content/70 mt-1">
            Don't have an account?{" "}
            <a
              className="link link-primary font-bold"
              onClick={() => navigate("/signup")}
            >
              Sign up
            </a>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Login;
