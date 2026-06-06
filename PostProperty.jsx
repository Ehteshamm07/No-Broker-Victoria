import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "./Toast.jsx";

export default function AuthScreen() {
  const { signIn, signUp } = useAuth();
  const notify = useToast();
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const isLogin = mode === "login";

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    setBusy(true);
    try {
      if (isLogin) {
        const { error } = await signIn(email, password);
        if (error) throw error;
        notify("Welcome back to NoBroker Victoria.", "success");
      } else {
        const { error } = await signUp(email, password);
        if (error) throw error;
        notify("Account created. You are signed in.", "success");
      }
    } catch (err) {
      setError(err.message || "Authentication failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="panel">
      <div className="card center">
        <p className="eyebrow">No broker. No fees.</p>
        <h1 className="display">NoBroker Victoria</h1>
        <p className="lede">
          Your direct line to rentals across Victoria — Melbourne, Geelong,
          Ballarat and Bendigo. {isLogin ? "Sign in to continue." : "Create an account to get started."}
        </p>

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              autoComplete={isLogin ? "current-password" : "new-password"}
              required
            />
          </div>
          <button className="btn btn-primary" type="submit" disabled={busy}>
            {busy ? "Please wait…" : isLogin ? "Sign in" : "Create account"}
          </button>
        </form>

        {error && <p className="error">{error}</p>}

        <p className="switch-line">
          {isLogin ? "New here? " : "Already have an account? "}
          <button
            type="button"
            className="btn-link"
            onClick={() => {
              setMode(isLogin ? "signup" : "login");
              setError("");
            }}
          >
            {isLogin ? "Create one" : "Sign in"}
          </button>
        </p>
      </div>
    </div>
  );
}
