
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router";
import { useState } from "react";

const Signup = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/signUp`,
        { firstName, lastName, emailId, password },
        { withCredentials: true }
      );

      dispatch(addUser(res.data.data));
      navigate("/profile", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100dvh-64px)] items-center justify-center bg-gradient-to-br from-base-200 via-base-100 to-primary/20 px-3 py-4">
      <div className="card w-full max-w-xs rounded-2xl border border-base-300/50 bg-base-100 shadow-xl">
        <div className="card-body gap-2 p-4">

          {/* Header */}
          <div className="text-center">
            <div className="mb-1 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-content shadow-md">
              <span className="text-xl font-extrabold">d</span>
            </div>

            <h2 className="text-xl font-extrabold tracking-tight">
              dev<span className="text-primary">Tinder</span>
            </h2>

            <p className="mt-1 text-xs text-base-content/60">
              Create your account and start connecting.
            </p>
          </div>

          {/* Signup Form */}
          <form onSubmit={handleSignup} className="space-y-1">

            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend text-xs">
                First Name
              </legend>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Enter first name"
                className="input input-bordered input-sm w-full rounded-lg"
                required
              />
            </fieldset>

            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend text-xs">
                Last Name
              </legend>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Enter last name"
                className="input input-bordered input-sm w-full rounded-lg"
                required
              />
            </fieldset>

            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend text-xs">
                Email Address
              </legend>
              <input
                type="email"
                value={emailId}
                onChange={(e) => setEmailId(e.target.value)}
                placeholder="you@example.com"
                className="input input-bordered input-sm w-full rounded-lg"
                required
              />
            </fieldset>

            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend text-xs">
                Password
              </legend>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="input input-bordered input-sm w-full rounded-lg"
                required
              />
            </fieldset>

            {/* Error */}
            {error && (
              <p className="pt-1 text-center text-xs text-error">
                {error}
              </p>
            )}

            {/* Signup Button */}
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary btn-sm mt-3 w-full rounded-lg"
            >
              {loading ? (
                <>
                  <span className="loading loading-spinner loading-xs" />
                  Creating Account...
                </>
              ) : (
                "Create Account →"
              )}
            </button>
          </form>

          {/* Login Link */}
          <p className="pt-1 text-center text-xs text-base-content/70">
            Already have an account?{" "}
            <button
              type="button"
              className="link link-primary font-bold"
              onClick={() => navigate("/login")}
            >
              Login
            </button>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Signup;
