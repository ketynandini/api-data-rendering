import { useState, useEffect } from "react";
import axios from "axios";
import DataList from "./components/DataList";
import Loader from "./components/Loader";

const API_URL = "https://jsonplaceholder.typicode.com/users";

function App() {
  // ===============================
  // STATE MANAGEMENT
  // ✅ Store API data
  // ✅ Loading state
  // ✅ Error state
  // ===============================
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ===============================
  // FETCH API DATA
  // ✅ useEffect runs once on load
  // ✅ axios fetches from public API
  // ===============================
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await axios.get(API_URL);
        setUsers(response.data);
      } catch (err) {
        setError("Failed to fetch data. Please try again later.");
        console.error("API Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // ===============================
  // CONDITIONAL RENDERING
  // ✅ Show loader while fetching
  // ✅ Show error if fetch fails
  // ✅ Show data on success
  // ===============================
  return (
    <div style={styles.app}>
      {/* Header */}
      <header style={styles.header}>
        <h1 style={styles.title}>👥 User Directory</h1>
        <p style={styles.subtitle}>Data from JSONPlaceholder API</p>
        {!loading && !error && (
          <p style={styles.count}>Total Users: {users.length}</p>
        )}
      </header>

      {/* Loading State */}
      {loading && <Loader />}

      {/* Error State */}
      {!loading && error && (
        <div style={styles.errorBox}>
          <p style={styles.errorText}>❌ {error}</p>
          <button
            style={styles.retryBtn}
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
      )}

      {/* Success State — Render Data */}
      {!loading && !error && users.length > 0 && <DataList users={users} />}

      {/* Empty State */}
      {!loading && !error && users.length === 0 && (
        <p style={styles.emptyText}>No users found.</p>
      )}
    </div>
  );
}

const styles = {
  app: {
    minHeight: "100vh",
    backgroundColor: "#f0f2f5",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    backgroundColor: "#3498db",
    color: "white",
    padding: "30px 20px",
    textAlign: "center",
  },
  title: {
    margin: "0 0 8px",
    fontSize: "32px",
  },
  subtitle: {
    margin: "0 0 8px",
    opacity: 0.9,
    fontSize: "16px",
  },
  count: {
    margin: 0,
    opacity: 0.8,
    fontSize: "14px",
  },
  errorBox: {
    textAlign: "center",
    marginTop: "60px",
  },
  errorText: {
    color: "#e74c3c",
    fontSize: "18px",
    marginBottom: "15px",
  },
  retryBtn: {
    padding: "10px 25px",
    backgroundColor: "#3498db",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "16px",
  },
  emptyText: {
    textAlign: "center",
    color: "#888",
    marginTop: "60px",
    fontSize: "18px",
  },
};

export default App;
