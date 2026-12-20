import { useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const helloWorldApi = async () => {
    try {
      const response = await axios.get(API);
      console.log(response.data.message);
    } catch (e) {
      console.error(e, `errored out requesting / api`);
    }
  };

  useEffect(() => {
    helloWorldApi();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top, #2a120a 0%, #0d0a0c 55%, #070506 100%)",
        color: "#f8f4ec",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        textAlign: "center",
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
      }}
    >
      <div
        style={{
          width: "96px",
          height: "96px",
          borderRadius: "24px",
          background:
            "linear-gradient(135deg, #f59e0b 0%, #d97706 45%, #991b1b 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 0 40px rgba(245, 158, 11, 0.35)",
          marginBottom: "1.75rem",
        }}
      >
        <svg
          width="54"
          height="54"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="NightOwl emblem"
        >
          <path
            d="M12 3L4 8V14C4 18.5 7.5 21 12 22C16.5 21 20 18.5 20 14V8L12 3Z"
            fill="#120c0c"
          />
          <path
            d="M7.5 11.5L10.5 12.8L9 14.5L7.5 11.5ZM16.5 11.5L13.5 12.8L15 14.5L16.5 11.5Z"
            fill="#fbbf24"
          />
          <path d="M12 13.5L10.5 16L12 18L13.5 16L12 13.5Z" fill="#dc2626" />
        </svg>
      </div>

      <p
        style={{
          color: "#fbbf24",
          fontSize: "0.8rem",
          fontWeight: 600,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          marginBottom: "0.75rem",
        }}
      >
        24/7 AI Business Operations
      </p>

      <h1
        style={{
          fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
          fontWeight: 700,
          lineHeight: 1.1,
          margin: "0 0 1rem 0",
          background: "linear-gradient(90deg, #fde68a 0%, #f59e0b 55%, #ef4444 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        NightOwl
      </h1>

      <p
        style={{
          maxWidth: "540px",
          fontSize: "1.1rem",
          lineHeight: 1.6,
          color: "#d6cfc4",
          margin: "0 0 2rem 0",
        }}
      >
        Your business never sleeps. NightOwl handles customer support and daily
        operations around the clock so you can focus on growth.
      </p>

      <div
        style={{
          display: "inline-block",
          padding: "0.85rem 1.75rem",
          borderRadius: "9999px",
          background: "linear-gradient(90deg, #d97706 0%, #b91c1c 100%)",
          color: "#fff",
          fontWeight: 600,
          fontSize: "0.95rem",
          boxShadow: "0 8px 24px rgba(185, 28, 28, 0.35)",
        }}
      >
        Launch Plan — $20/month
      </div>
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}>
            <Route index element={<Home />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
