import React from "react"
import ReactDOM from "react-dom/client"
import { inject } from "@vercel/analytics"
import App from "./App.jsx"
import "./index.css"

// Cookie-free page view stats. Only reports on Vercel deployments with Web Analytics
// enabled in the project dashboard; in development it just logs to the console.
// Opens of each Buddha steer future ones (see generate_buddha.py), so the owner's own
// visits are left out: open /?ignore-me once per browser, or /?ignore-me=0 to undo.
const IGNORE_KEY = "va-disable"
try {
  const ignore = new URLSearchParams(window.location.search).get("ignore-me")
  if (ignore === "0") {
    localStorage.removeItem(IGNORE_KEY)
    window.alert("Visits from this browser are counted again.")
  } else if (ignore !== null) {
    localStorage.setItem(IGNORE_KEY, "1")
    window.alert("Visits from this browser are no longer counted.")
  }
} catch {
  // Storage is blocked in this browser, so its visits stay counted.
}

inject({
  beforeSend: (event) => {
    try {
      return localStorage.getItem(IGNORE_KEY) ? null : event
    } catch {
      return event
    }
  },
})

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
