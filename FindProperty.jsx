import { useState } from "react";
import { useAuth } from "./context/AuthContext.jsx";
import { useToast } from "./components/Toast.jsx";
import AuthScreen from "./components/AuthScreen.jsx";
import HomeScreen from "./components/HomeScreen.jsx";
import PostProperty from "./components/PostProperty.jsx";
import FindProperty from "./components/FindProperty.jsx";
import Confirmation from "./components/Confirmation.jsx";

export default function App() {
  const { user, loading, signOut } = useAuth();
  const notify = useToast();
  const [screen, setScreen] = useState("home"); // home | post | find | confirm
  const [confirmMsg, setConfirmMsg] = useState("");

  if (loading) {
    return <div className="boot">NoBroker Victoria…</div>;
  }

  // Not signed in -> auth gate (this is the security boundary for the app).
  if (!user) {
    return (
      <div className="app-shell">
        <header className="topbar">
          <div className="brand">
            <span className="pin" />
            <span className="mark">NoBroker Victoria</span>
          </div>
        </header>
        <main className="stage">
          <AuthScreen />
        </main>
      </div>
    );
  }

  async function handleLogout() {
    await signOut();
    setScreen("home");
    notify("You have been signed out.", "info");
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="pin" />
          <span className="mark">NoBroker Victoria</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span className="who">{user.email}</span>
          <button className="btn-link" onClick={handleLogout}>
            Sign out
          </button>
        </div>
      </header>

      <main className="stage">
        {screen === "home" && <HomeScreen onNavigate={setScreen} />}
        {screen === "post" && (
          <PostProperty
            onNavigate={setScreen}
            onPosted={(msg) => {
              setConfirmMsg(msg);
              setScreen("confirm");
            }}
          />
        )}
        {screen === "find" && <FindProperty onNavigate={setScreen} />}
        {screen === "confirm" && (
          <Confirmation message={confirmMsg} onNavigate={setScreen} />
        )}
      </main>
    </div>
  );
}
