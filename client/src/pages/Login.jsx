function Login() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#050816",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          width: "350px",
          background: "#111827",
          padding: "40px",
          borderRadius: "20px",
          boxShadow: "0 0 20px rgba(0,0,0,0.5)",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            color: "#22d3ee",
            fontSize: "48px",
            marginBottom: "10px",
          }}
        >
          FlowSphere
        </h1>

        <p
          style={{
            color: "gray",
            marginBottom: "30px",
          }}
        >
          Smart Project Command Center 🚀
        </p>

        <input
          type="email"
          placeholder="Email Address"
          style={{
            width: "100%",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "10px",
            border: "1px solid gray",
            background: "#000",
            color: "white",
            boxSizing: "border-box",
          }}
        />

        <input
          type="password"
          placeholder="Password"
          style={{
            width: "100%",
            padding: "15px",
            marginBottom: "20px",
            borderRadius: "10px",
            border: "1px solid gray",
            background: "#000",
            color: "white",
            boxSizing: "border-box",
          }}
        />

        <button
          style={{
            width: "100%",
            padding: "15px",
            background: "#22d3ee",
            border: "none",
            borderRadius: "10px",
            fontWeight: "bold",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Login
        </button>
      </div>
    </div>
  )
}

export default Login