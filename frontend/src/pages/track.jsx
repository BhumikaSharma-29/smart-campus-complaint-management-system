import './track.css'

function Track({
  complaints,
  user,
  onBack,
}) {
  const myComplaints =
    complaints.filter(
      (complaint) =>
        complaint.student === user?.name
    )


  return (
    <div className="track-container">

      <div className="track-box">

        {/* HEADER */}

        <div className="track-header">

          <span>
            SMART CAMPUS
          </span>

          <h1>
            Track Complaints
          </h1>

          <p>
            Monitor the actual progress of your
            complaint.
          </p>

        </div>


        {myComplaints.length === 0 ? (

          <div className="track-empty">

            <div className="empty-track-icon">
              ✓
            </div>

            <h3>
              No Complaints Yet
            </h3>

            <p>
              You have not submitted any
              complaints yet.
            </p>

          </div>

        ) : (

          myComplaints.map(
            (complaint) => (

              <div
                className="track-card"
                key={complaint.id}
              >

                {/* TOP */}

                <div className="track-card-top">

                  <div>

                    <span>
                      {complaint.id}
                    </span>

                    <h3>
                      {complaint.title}
                    </h3>

                  </div>


                  <strong
                    className={
                      complaint.status.startsWith(
                        'Resolved'
                      )
                        ? 'status-resolved'
                        : complaint.status.includes(
                            'Escalated'
                          )
                        ? 'status-escalated'
                        : 'status-submitted'
                    }
                  >
                    {complaint.status}
                  </strong>

                </div>


                {/* DETAILS */}

                <div className="track-details">

                  <p>
                    <b>
                      Category:
                    </b>{' '}
                    {complaint.category}
                  </p>

                  <p>
                    <b>
                      Date:
                    </b>{' '}
                    {complaint.date}
                  </p>

                  <p>
                    <b>
                      Current Level:
                    </b>{' '}
                    {complaint.currentLevel ===
                    'Closed'
                      ? 'Complaint Closed'
                      : complaint.currentLevel}
                  </p>

                </div>


                {/* DESCRIPTION */}

                <div className="track-description">

                  <b>
                    Description
                  </b>

                  <p>
                    {complaint.description}
                  </p>

                </div>


                {/* TIMELINE */}

                <div className="timeline">

                  {(complaint.timeline || []).map(
                    (item, index) => (

                      <div
                        className={`timeline-item ${
                          index ===
                          complaint.timeline
                            .length -
                            1
                            ? 'timeline-last'
                            : ''
                        }`}
                        key={`${complaint.id}-${index}`}
                      >

                        <div className="timeline-marker">
                          ✓
                        </div>


                        <div className="timeline-content">

                          <b>
                            {item.title}
                          </b>

                          <small>
                            {item.detail}
                          </small>

                        </div>

                      </div>

                    )
                  )}

                </div>

              </div>

            )
          )

        )}


        {/* BACK TO DASHBOARD */}

        <button
          onClick={onBack}
          className="track-dashboard-btn"
        >
          <span>
            ←
          </span>

          Back to Dashboard

        </button>

      </div>

    </div>
  )
}

export default Track