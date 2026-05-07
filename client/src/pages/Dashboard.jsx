import { useState } from "react"

function Dashboard() {

  const [tasks, setTasks] = useState([
    "UI Design System",
    "Backend API Development",
    "Dashboard Planning"
  ])

  const [newTask, setNewTask] = useState("")

  const addTask = () => {
    if(newTask.trim() !== ""){
      setTasks([...tasks, newTask])
      setNewTask("")
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        background: "#050816",
        color: "white",
        fontFamily: "Arial",
      }}
    >

      {/* Sidebar */}
      <div
        style={{
          width: "250px",
          background: "#111827",
          padding: "30px",
        }}
      >

        <h1
          style={{
            color: "#22d3ee",
            fontSize: "40px",
          }}
        >
          FlowSphere
        </h1>

        <div style={{ marginTop: "50px" }}>

          <p style={{ marginBottom: "25px" }}>
            Dashboard
          </p>

          <p style={{ marginBottom: "25px" }}>
            Projects
          </p>

          <p style={{ marginBottom: "25px" }}>
            Tasks
          </p>

          <p style={{ marginBottom: "25px" }}>
            Team
          </p>

        </div>

      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: "40px" }}>

        <h1 style={{ fontSize: "60px" }}>
          Welcome Back 👋
        </h1>

        <p
          style={{
            color: "gray",
            marginTop: "10px",
          }}
        >
          Productivity Overview
        </p>

        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: "20px",
            marginTop: "40px",
          }}
        >

          <div
            style={{
              background: "#111827",
              padding: "30px",
              borderRadius: "20px",
            }}
          >
            <h3>Total Projects</h3>

            <h1 style={{ fontSize: "50px" }}>
              12
            </h1>
          </div>

          <div
            style={{
              background: "#111827",
              padding: "30px",
              borderRadius: "20px",
            }}
          >
            <h3>Completed Tasks</h3>

            <h1 style={{ fontSize: "50px" }}>
              48
            </h1>
          </div>

          <div
            style={{
              background: "#111827",
              padding: "30px",
              borderRadius: "20px",
            }}
          >
            <h3>Overdue</h3>

            <h1
              style={{
                fontSize: "50px",
                color: "red",
              }}
            >
              3
            </h1>
          </div>

          <div
            style={{
              background: "#111827",
              padding: "30px",
              borderRadius: "20px",
            }}
          >
            <h3>Productivity</h3>

            <h1
              style={{
                fontSize: "50px",
                color: "#22d3ee",
              }}
            >
              82%
            </h1>
          </div>

        </div>

        {/* Add Task */}
        <div
          style={{
            marginTop: "50px",
            display: "flex",
            gap: "15px"
          }}
        >

          <input
            value={newTask}
            onChange={(e)=>setNewTask(e.target.value)}
            placeholder="Create New Task"
            style={{
              flex: 1,
              padding: "15px",
              borderRadius: "10px",
              border: "1px solid gray",
              background: "#111827",
              color: "white",
              fontSize: "16px"
            }}
          />

          <button
            onClick={addTask}
            style={{
              padding: "15px 25px",
              background: "#22d3ee",
              border: "none",
              borderRadius: "10px",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            Add Task
          </button>

        </div>

        {/* Task Board */}
        <div style={{ marginTop: "60px" }}>

          <h1 style={{ marginBottom: "30px" }}>
            Task Workflow
          </h1>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "20px",
            }}
          >

            {/* Planned */}
            <div
              style={{
                background: "#111827",
                padding: "20px",
                borderRadius: "20px",
              }}
            >

              <h2 style={{ color: "yellow" }}>
                Planned
              </h2>

              {tasks.map((task,index)=>(
                <div
                  key={index}
                  style={{
                    background:"black",
                    padding:"15px",
                    borderRadius:"10px",
                    marginTop:"15px"
                  }}
                >
                  {task}
                </div>
              ))}

            </div>

            {/* Active */}
            <div
              style={{
                background: "#111827",
                padding: "20px",
                borderRadius: "20px",
              }}
            >

              <h2 style={{ color: "#22d3ee" }}>
                Active
              </h2>

              <div
                style={{
                  background: "black",
                  padding: "15px",
                  borderRadius: "10px",
                  marginTop: "20px",
                }}
              >
                Backend API Development
              </div>

            </div>

            {/* Completed */}
            <div
              style={{
                background: "#111827",
                padding: "20px",
                borderRadius: "20px",
              }}
            >

              <h2 style={{ color: "lightgreen" }}>
                Completed
              </h2>

              <div
                style={{
                  background: "black",
                  padding: "15px",
                  borderRadius: "10px",
                  marginTop: "20px",
                }}
              >
                Dashboard Planning
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Dashboard