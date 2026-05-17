const DataList = ({ users }) => {
  return (
    <div style={styles.grid}>
      {users.map((user) => (
        <div key={user.id} style={styles.card}>
          {/* Avatar */}
          <div style={styles.avatar}>{user.name.charAt(0).toUpperCase()}</div>

          {/* User Info */}
          <h3 style={styles.name}>{user.name}</h3>
          <p style={styles.info}>📧 {user.email}</p>
          <p style={styles.info}>📞 {user.phone}</p>
          <p style={styles.info}>🌐 {user.website}</p>
          <p style={styles.info}>🏢 {user.company.name}</p>
          <p style={styles.info}>
            📍 {user.address.city}, {user.address.street}
          </p>
        </div>
      ))}
    </div>
  );
};

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "20px",
    padding: "20px",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "10px",
    padding: "20px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
    transition: "transform 0.2s",
    cursor: "pointer",
  },
  avatar: {
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    backgroundColor: "#3498db",
    color: "white",
    fontSize: "24px",
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 15px",
  },
  name: {
    margin: "0 0 10px",
    color: "#333",
    fontSize: "18px",
  },
  info: {
    margin: "5px 0",
    color: "#666",
    fontSize: "14px",
  },
};

export default DataList;
