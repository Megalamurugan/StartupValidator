import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Dashboard from "./components/Dashboard";
import Login from "./components/Login";
import Register from "./components/Register";

function App() {
  const [user, setUser] = useState(null); 
  const [showLogin, setShowLogin] = useState(true);

  const handleLogin = (userData) => setUser(userData);
  const handleRegister = (userData) => setUser(userData);
  const handleLogout = () => { setUser(null); setShowLogin(true); };

  if (!user) {
    return (
      <div className="flex flex-col min-h-screen justify-center items-center bg-gray-50">
        {showLogin ? (
          <Login onLogin={handleLogin} switchToRegister={() => setShowLogin(false)} />
        ) : (
          <Register onRegister={handleRegister} switchToLogin={() => setShowLogin(true)} />
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar user={user} onLogout={handleLogout} />
      <main className="flex-grow container mx-auto px-4 py-6">
        <Dashboard />
      </main>
      <Footer />
    </div>
  );
}

export default App;
