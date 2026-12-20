import './dashboard.css'

function Dashboard({
  user,
  complaints,
  onNewComplaint,
  onTrack,
  onLogout,
  onHome,
  onUpdateComplaint,
}) {
  const role = user?.role

  const visibleComplaints =
    role === 'Student'
      ? complaints.filter(
          (complaint) =>
            complaint.student === user?.name
        )
      : complaints.filter(
          (complaint) =>
            complaint.currentLevel === role
        )


  // ================= Mentor / HOD RESOLVE =================

  const handleResolve = (complaint) => {
    let newTimeline = [
      ...(complaint.timeline || []),
    ]

    if (role === 'Mentor') {
      newTimeline.push({
        title: 'Mentor Review',
        detail: 'Reviewed by Mentor',
      })

      newTimeline.push({
        title: 'Complaint Closed',
        detail: 'Resolved by Mentor',
      })
    }

    if (role === 'HOD') {
      newTimeline.push({
        title: 'HOD Review',
        detail: 'Reviewed by HOD',
      })

      newTimeline.push({
        title: 'Complaint Closed',
        detail: 'Resolved by HOD',
      })
    }

    if (role === 'Higher Management') {
      newTimeline.push({
        title: 'Higher Management Review',
        detail: 'Reviewed by Higher Management',
      })

      newTimeline.push({
        title: 'Complaint Closed',
        detail:
          'Resolved by Higher Management',
      })
    }

    onUpdateComplaint(
      complaint.id,
      `Resolved by ${role}`,
      'Closed',
      {
        MentorReviewed:
          role === 'Mentor'
            ? true
            : complaint.MentorReviewed,

        resolvedBy: role,

        timeline: newTimeline,
      }
    )
  }


  // ================= ESCALATE =================

  const handleEscalate = (complaint) => {
    let newTimeline = [
      ...(complaint.timeline || []),
    ]

    if (role === 'Mentor') {

      newTimeline.push({
        title: 'Mentor Review',
        detail: 'Reviewed by Mentor',
      })

      newTimeline.push({
        title: 'Mentor Escalated to HOD',
        detail:
          'Complaint forwarded to HOD',
      })


      onUpdateComplaint(
        complaint.id,
        'Mentor Escalated to HOD',
        'HOD',
        {
          MentorReviewed: true,
          resolvedBy: null,
          timeline: newTimeline,
        }
      )
    }


    if (role === 'HOD') {

      newTimeline.push({
        title: 'HOD Review',
        detail: 'Reviewed by HOD',
      })

      newTimeline.push({
        title:
          'HOD Escalated to Higher Management',
        detail:
          'Complaint forwarded to Higher Management',
      })


      onUpdateComplaint(
        complaint.id,
        'HOD Escalated to Higher Management',
        'Higher Management',
        {
          MentorReviewed: true,
          resolvedBy: null,
          timeline: newTimeline,
        }
      )
    }
  }


  return (
    <div className="dashboard">

      {/* HEADER */}

      <header className="dashboard-header">

        <div className="dashboard-brand">

          <div className="dashboard-logo">
            SC
          </div>

          <div>
            <h1>
              Smart Campus
            </h1>

            <span>
              Complaint Management System
            </span>
          </div>

        </div>


        <div className="dashboard-header-actions">

          <button
            onClick={onHome}
            className="dashboard-home-btn"
          >
            <span>⌂</span>
            Home
          </button>


          <button
            onClick={onLogout}
            className="dashboard-logout-btn"
          >
            Logout
          </button>

        </div>

      </header>


      <main className="dashboard-content">

        {/* WELCOME */}

        <div className="welcome-box">

          <div>

            <p className="small-title">
              DASHBOARD
            </p>

            <h2>
              Welcome, {user?.name}
            </h2>

            <p>
              Manage and track your campus
              complaints from here.
            </p>

          </div>


          <div className="role-badge">
            {role}
          </div>

        </div>


        {/* STUDENT */}

        {role === 'Student' && (
          <>

            <div className="dashboard-actions">

              <div
                className="dashboard-card"
                onClick={onNewComplaint}
              >

                <div className="card-icon">
                  +
                </div>

                <h3>
                  Submit Complaint
                </h3>

                <p>
                  Report a new campus-related
                  problem.
                </p>

                <span>
                  Submit Now →
                </span>

              </div>


              <div
                className="dashboard-card"
                onClick={onTrack}
              >

                <div className="card-icon">
                  ✓
                </div>

                <h3>
                  Track Complaints
                </h3>

                <p>
                  Check your complaint status
                  and progress.
                </p>

                <span>
                  View Complaints →
                </span>

              </div>

            </div>


            <div className="stats-container">

              <div className="stat-card">

                <h3>
                  {visibleComplaints.length}
                </h3>

                <p>
                  Total Complaints
                </p>

              </div>


              <div className="stat-card">

                <h3>
                  {
                    visibleComplaints.filter(
                      (c) =>
                        c.status ===
                        'Complaint Submitted'
                    ).length
                  }
                </h3>

                <p>
                  Submitted
                </p>

              </div>


              <div className="stat-card">

                <h3>
                  {
                    visibleComplaints.filter(
                      (c) =>
                        c.status.startsWith(
                          'Resolved by'
                        )
                    ).length
                  }
                </h3>

                <p>
                  Resolved
                </p>

              </div>

            </div>

          </>
        )}


        {/* STAFF */}

        {role !== 'Student' && (

          <div className="staff-section">

            <div className="section-title">

              <div>

                <p className="small-title">
                  COMPLAINTS
                </p>

                <h2>
                  Complaints Assigned to {role}
                </h2>

              </div>


              <div className="complaint-count">
                {visibleComplaints.length}
              </div>

            </div>


            {visibleComplaints.length === 0 ? (

              <div className="no-data">

                <div className="empty-icon">
                  ✓
                </div>

                <h3>
                  No complaints available
                </h3>

                <p>
                  There are currently no complaints
                  assigned to you.
                </p>

              </div>

            ) : (

              <div className="complaints-list">

                {visibleComplaints.map(
                  (complaint) => (

                    <div
                      className="complaint-card"
                      key={complaint.id}
                    >

                      <div className="complaint-top">

                        <div>

                          <span className="complaint-id">
                            {complaint.id}
                          </span>

                          <h3>
                            {complaint.title}
                          </h3>

                        </div>


                        <span className="status-badge">
                          {complaint.status}
                        </span>

                      </div>


                      <div className="complaint-info">

                        <p>
                          <strong>
                            Student:
                          </strong>{' '}
                          {complaint.student}
                        </p>

                        <p>
                          <strong>
                            Category:
                          </strong>{' '}
                          {complaint.category}
                        </p>

                        <p>
                          <strong>
                            Date:
                          </strong>{' '}
                          {complaint.date}
                        </p>

                      </div>


                      <div className="description-box">

                        <strong>
                          Description
                        </strong>

                        <p>
                          {complaint.description}
                        </p>

                      </div>


                      <div className="action-buttons">

                        {(role === 'Mentor' ||
                          role === 'HOD') && (
                          <>

                            <button
                              className="resolve-button"
                              onClick={() =>
                                handleResolve(
                                  complaint
                                )
                              }
                            >
                              ✓ Resolve Complaint
                            </button>


                            <button
                              className="escalate-button"
                              onClick={() =>
                                handleEscalate(
                                  complaint
                                )
                              }
                            >
                              ↑{' '}
                              {role === 'Mentor'
                                ? 'Escalate to HOD'
                                : 'Escalate to Higher Management'}
                            </button>

                          </>
                        )}


                        {role ===
                          'Higher Management' && (

                          <button
                            className="resolve-button full-button"
                            onClick={() =>
                              handleResolve(
                                complaint
                              )
                            }
                          >
                            ✓ Resolve & Close
                          </button>

                        )}

                      </div>

                    </div>
                  )
                )}

              </div>

            )}

          </div>

        )}

      </main>

    </div>
  )
}

export default Dashboard