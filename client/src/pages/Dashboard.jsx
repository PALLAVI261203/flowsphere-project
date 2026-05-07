import { useState } from "react"

function Dashboard() {

  const [tasks, setTasks] = useState([
    "AI Workflow Automation",
    "Realtime Collaboration Upgrade",
    "Predictive Analytics Engine"
  ])

  const [newTask, setNewTask] = useState("")

  const addTask = () => {
    if(newTask.trim() !== ""){
      setTasks([...tasks, newTask])
      setNewTask("")
    }
  }

  const glassCard = {
    background: "rgba(15,23,42,0.65)",
    border: "1px solid rgba(255,255,255,0.06)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    boxShadow: "0 10px 40px rgba(0,0,0,0.35)",
    borderRadius: "24px",
    transition: "0.3s ease",
    cursor: "pointer"
  }

  return (

    <div
      style={{
        minHeight: "100vh",
        background: "#020617",
        overflow: "hidden",
        color: "white",
        fontFamily: "Inter, Arial, sans-serif",
        position: "relative"
      }}
    >

      {/* Background Orbs */}

      <div
        style={{
          position: "absolute",
          width: "700px",
          height: "700px",
          background: "#0ea5e9",
          borderRadius: "50%",
          filter: "blur(240px)",
          top: "-250px",
          left: "-250px",
          opacity: 0.15
        }}
      ></div>

      <div
        style={{
          position: "absolute",
          width: "500px",
          height: "500px",
          background: "#7c3aed",
          borderRadius: "50%",
          filter: "blur(220px)",
          bottom: "-180px",
          right: "-100px",
          opacity: 0.12
        }}
      ></div>

      <div
        style={{
          display: "flex",
          position: "relative",
          zIndex: 1
        }}
      >

        {/* Sidebar */}

        <div
          style={{
            width: "260px",
            minHeight: "100vh",
            padding: "35px",
            background: "rgba(255,255,255,0.03)",
            borderRight: "1px solid rgba(255,255,255,0.05)",
            backdropFilter: "blur(20px)"
          }}
        >

          <h1
            style={{
              fontSize: "42px",
              fontWeight: "bold",
              background: "linear-gradient(to right,#38bdf8,#8b5cf6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}
          >
            FlowSphere
          </h1>

          <p
            style={{
              color: "#94a3b8",
              marginTop: "10px",
              fontSize: "14px"
            }}
          >
            Operational Intelligence Platform
          </p>

          <div
            style={{
              marginTop: "60px",
              display: "flex",
              flexDirection: "column",
              gap: "18px"
            }}
          >

            {[
              "Overview",
              "Projects",
              "Workflow",
              "Analytics",
              "Team"
            ].map((item,index)=>(
              <div
                key={index}
                style={{
                  padding: "16px",
                  borderRadius: "16px",
                  background:
                    index===0
                      ? "linear-gradient(135deg,#0ea5e9,#8b5cf6)"
                      : "rgba(255,255,255,0.03)",
                  fontWeight: "600"
                }}
              >
                {item}
              </div>
            ))}

          </div>

        </div>

        {/* Main */}

        <div
          style={{
            flex: 1,
            padding: "40px"
          }}
        >

          {/* Header */}

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}
          >

            <div>

              <p
                style={{
                  color: "#38bdf8",
                  fontWeight: "600",
                  letterSpacing: "1px"
                }}
              >
                OPERATIONAL INTELLIGENCE CENTER
              </p>

              <h1
                style={{
                  fontSize: "68px",
                  lineHeight: 1.1,
                  marginTop: "10px",
                  fontWeight: "bold"
                }}
              >
                Build High <br />
                Performance Teams
              </h1>

              <p
                style={{
                  color: "#94a3b8",
                  marginTop: "18px",
                  fontSize: "18px",
                  maxWidth: "650px"
                }}
              >
                Centralized AI-powered ecosystem for workflow automation,
                predictive analytics, and realtime project orchestration.
              </p>

            </div>

            {/* AI Insight */}

            <div
              style={{
                ...glassCard,
                width: "320px",
                padding: "30px"
              }}
            >

              <p
                style={{
                  color: "#38bdf8",
                  fontWeight: "600"
                }}
              >
                AI Productivity Score
              </p>

              <h1
                style={{
                  fontSize: "80px",
                  marginTop: "10px"
                }}
              >
                94%
              </h1>

              <p
                style={{
                  color: "#94a3b8",
                  marginTop: "10px"
                }}
              >
                Workflow efficiency increased by 18% this sprint.
              </p>

            </div>

          </div>

          {/* Analytics */}

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gap: "22px",
              marginTop: "50px"
            }}
          >

            {[
              ["Active Projects","18"],
              ["Tasks Completed","134"],
              ["Team Velocity","87%"],
              ["Deployments","26"]
            ].map((card,index)=>(
              <div
                key={index}
                style={{
                  ...glassCard,
                  padding: "28px"
                }}
                onMouseEnter={(e)=>{
                  e.currentTarget.style.transform = "translateY(-6px)"
                }}
                onMouseLeave={(e)=>{
                  e.currentTarget.style.transform = "translateY(0px)"
                }}
              >

                <p
                  style={{
                    color: "#94a3b8"
                  }}
                >
                  {card[0]}
                </p>

                <h1
                  style={{
                    fontSize: "54px",
                    marginTop: "12px"
                  }}
                >
                  {card[1]}
                </h1>

              </div>
            ))}

          </div>

          {/* Activity + AI */}

          <div
            style={{
              marginTop: "35px",
              display: "grid",
              gridTemplateColumns: "2fr 1fr",
              gap: "24px"
            }}
          >

            {/* Activity Feed */}

            <div
              style={{
                ...glassCard,
                padding: "30px"
              }}
            >

              <h2
                style={{
                  fontSize: "28px"
                }}
              >
                Realtime Operational Activity
              </h2>

              <div style={{ marginTop: "25px" }}>

                {[
                  "Sprint synchronization completed successfully",
                  "AI workload balancing optimized",
                  "Backend deployment pipeline updated",
                  "Security orchestration verified",
                  "Predictive analytics engine calibrated"
                ].map((item,index)=>(
                  <div
                    key={index}
                    style={{
                      padding: "18px",
                      marginTop: "14px",
                      background: "rgba(255,255,255,0.03)",
                      borderRadius: "16px",
                      border: "1px solid rgba(255,255,255,0.04)"
                    }}
                  >
                    {item}
                  </div>
                ))}

              </div>

            </div>

            {/* AI Recommendation */}

            <div
              style={{
                background: "linear-gradient(135deg,#0ea5e9,#8b5cf6)",
                padding: "30px",
                borderRadius: "24px",
                boxShadow: "0 10px 40px rgba(0,0,0,0.35)"
              }}
            >

              <p
                style={{
                  opacity: 0.8
                }}
              >
                AI Recommendation
              </p>

              <h1
                style={{
                  fontSize: "38px",
                  marginTop: "20px",
                  lineHeight: 1.2
                }}
              >
                Optimize sprint workload distribution
              </h1>

              <p
                style={{
                  marginTop: "20px",
                  opacity: 0.85,
                  lineHeight: 1.7
                }}
              >
                FlowSphere AI identified resource imbalance in the
                analytics pipeline and recommends automated task allocation.
              </p>

            </div>

          </div>

          {/* Workflow Engine */}

          <div
            style={{
              marginTop: "40px",
              ...glassCard,
              padding: "30px"
            }}
          >

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}
            >

              <h1
                style={{
                  fontSize: "34px"
                }}
              >
                Autonomous Workflow Engine
              </h1>

              <div
                style={{
                  padding: "12px 20px",
                  borderRadius: "14px",
                  background: "linear-gradient(135deg,#0ea5e9,#8b5cf6)",
                  fontWeight: "600"
                }}
              >
                Live Synchronization
              </div>

            </div>

            {/* Input */}

            <div
              style={{
                display: "flex",
                gap: "15px",
                marginTop: "30px"
              }}
            >

              <input
                value={newTask}
                onChange={(e)=>setNewTask(e.target.value)}
                placeholder="Deploy intelligent workflow..."
                style={{
                  flex: 1,
                  padding: "18px",
                  borderRadius: "16px",
                  border: "1px solid rgba(255,255,255,0.08)",
                  background: "rgba(255,255,255,0.04)",
                  color: "white",
                  fontSize: "16px",
                  outline: "none"
                }}
              />

              <button
                onClick={addTask}
                style={{
                  padding: "18px 28px",
                  borderRadius: "16px",
                  border: "none",
                  background: "linear-gradient(135deg,#0ea5e9,#8b5cf6)",
                  color: "white",
                  fontWeight: "bold",
                  cursor: "pointer",
                  fontSize: "15px"
                }}
              >
                Deploy Task
              </button>

            </div>

            {/* Tasks */}

            <div
              style={{
                marginTop: "30px",
                display: "grid",
                gap: "18px"
              }}
            >

              {tasks.map((task,index)=>(
                <div
                  key={index}
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.05)",
                    padding: "22px",
                    borderRadius: "18px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                  }}
                >

                  <div>

                    <h3
                      style={{
                        fontSize: "18px"
                      }}
                    >
                      {task}
                    </h3>

                    <p
                      style={{
                        color: "#94a3b8",
                        marginTop: "8px",
                        fontSize: "14px"
                      }}
                    >
                      Intelligent orchestration enabled
                    </p>

                  </div>

                  <div
                    style={{
                      color: "#38bdf8",
                      fontWeight: "bold"
                    }}
                  >
                    Active
                  </div>

                </div>
              ))}

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Dashboard