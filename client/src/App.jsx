// Import Components
import Navbar from "./components/navbar";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  return (
    <div className="app">
      {/* Navarbar */}
      <Navbar />

      <main className="main">
        <Dashboard/>
      </main>
    </div>
  );
}

export default App;
