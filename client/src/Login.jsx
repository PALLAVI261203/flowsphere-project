function Login() {
  return (
    <div style={{
      minHeight:"100vh",
      display:"flex",
      justifyContent:"center",
      alignItems:"center",
      background:"#050816",
      color:"white"
    }}>

      <div style={{
        background:"#111827",
        padding:"40px",
        borderRadius:"20px",
        width:"350px",
        textAlign:"center"
      }}>

        <h1 style={{
          fontSize:"50px",
          color:"#22d3ee"
        }}>
          FlowSphere
        </h1>

        <p style={{
          color:"gray",
          marginTop:"10px"
        }}>
          Smart Project Command Center
        </p>

        <input
          type="email"
          placeholder="Email Address"
          style={{
            width:"100%",
            padding:"15px",
            marginTop:"30px",
            background:"#000",
            border:"1px solid gray",
            borderRadius:"10px",
            color:"white"
          }}
        />

        <input
          type="password"
          placeholder="Password"
          style={{
            width:"100%",
            padding:"15px",
            marginTop:"15px",
            background:"#000",
            border:"1px solid gray",
            borderRadius:"10px",
            color:"white"
          }}
        />

        <button style={{
          width:"100%",
          padding:"15px",
          marginTop:"20px",
          background:"#22d3ee",
          border:"none",
          borderRadius:"10px",
          fontWeight:"bold",
          cursor:"pointer"
        }}>
          Login
        </button>

      </div>

    </div>
  )
}

export default Login