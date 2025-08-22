// Write your code here

import './index.css'

const AppointmentItem = prop => {
  const {each, toggleIsStarted} = prop
  const {id, title, date, isStarted} = each
  const onToggle = () => {
    toggleIsStarted(id)
  }
  const istrue = isStarted
    ? 'https://assets.ccbp.in/frontend/react-js/appointments-app/filled-star-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/appointments-app/star-img.png'
  return (
    <li className="appointment-container">
      <div className="head-and-star">
        <p>{title}</p>
        <button
          className="btn"
          type="button"
          onClick={onToggle}
          data-testid="star"
          alt="star"
        >
          <img id="img" className="star" alt="star" src={istrue} />
        </button>
      </div>
      <p className="date-and-day">Date: {date}</p>
    </li>
  )
}

export default AppointmentItem
