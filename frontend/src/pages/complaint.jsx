import './complaint.css'

function Complaint({ onSubmit, onBack }) {

  const handleSubmit = (e) => {

    e.preventDefault()

    const title =
      e.target.title.value.trim()

    const category =
      e.target.category.value

    const description =
      e.target.description.value.trim()

    if (!title || !category || !description) {
      alert('Please fill all fields')
      return
    }

    onSubmit({
      title,
      category,
      description,
    })
  }

  return (

    <div className="complaint-container">

      <div className="complaint-box">

        <div className="complaint-header">

          <span>
            SMART CAMPUS
          </span>

          <h1>
            Submit Complaint
          </h1>

          <p>
            Tell us about your campus problem.
          </p>

        </div>


        <form onSubmit={handleSubmit}>

          <label>
            Complaint Title
          </label>

          <input
            type="text"
            name="title"
            placeholder="Example: Classroom fan not working"
          />


          <label>
            Complaint Category
          </label>

          <select name="category">

            <option value="">
              Select Category
            </option>

            <option value="Academic">
              Academic
            </option>

            <option value="Infrastructure">
              Infrastructure
            </option>

            <option value="Electrical">
              Electrical
            </option>

            <option value="Cleanliness">
              Cleanliness
            </option>

            <option value="Internet">
              Internet / Wi-Fi
            </option>

            <option value="Other">
              Other
            </option>

          </select>


          <label>
            Complaint Description
          </label>

          <textarea
            name="description"
            rows="6"
            placeholder="Describe your problem in detail..."
          ></textarea>


          <button
            type="submit"
            className="submit-complaint-btn"
          >
            Submit Complaint
          </button>

        </form>


        <button
          className="back-button"
          onClick={onBack}
        >
          ← Back to Dashboard
        </button>

      </div>

    </div>
  )
}

export default Complaint