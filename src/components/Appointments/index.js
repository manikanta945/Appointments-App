import {Component} from 'react'
import {v4} from 'uuid'
import {format} from 'date-fns'
import './index.css'
import AppointmentItem from '../AppointmentItem'

class Appointments extends Component {
  state = {inputText: '', inputDate: '', istoggle: false, appointmentList: []}

  toggleIsStarted = id => {
    this.setState(prevs => ({
      appointmentList: prevs.appointmentList.map(eachAppointment => {
        if (id === eachAppointment.id) {
          return {...eachAppointment, isStarted: !eachAppointment.isStarted}
        }
        return eachAppointment
      }),
    }))
  }

  starred = () => {
    const {istoggle} = this.state
    this.setState({istoggle: !istoggle})
  }

  onInputText = event => {
    this.setState({
      inputText: event.target.value,
    })
  }

  onInputDate = events => {
    this.setState({
      inputDate: events.target.value,
    })
  }

  appointmentSubmit = event => {
    event.preventDefault()
    const {inputText, inputDate} = this.state
    const formatDate = inputDate
      ? format(new Date(inputDate), 'dd MMMM yyyy, EEEE')
      : ''
    const newAppointment = {
      id: v4(),
      title: inputText,
      date: formatDate,
      isStarted: false,
    }
    this.setState(prevs => ({
      appointmentList: [...prevs.appointmentList, newAppointment],
      inputText: '',
      inputDate: '',
    }))
  }

  getFilteredAppointmentsList = () => {
    const {appointmentList, istoggle} = this.state
    if (istoggle) {
      return appointmentList.filter(each => each.isStarted === true)
    }
    return appointmentList
  }

  render() {
    const {inputText, inputDate, istoggle} = this.state
    const filtereClassName = istoggle ? 'filter-filled' : 'filter-empty'
    const filteredAppointmentsList = this.getFilteredAppointmentsList()
    return (
      <div className="background-container">
        <div className="container">
          <div className="inner-container">
            <form
              className="appointment-side"
              onSubmit={this.appointmentSubmit}
            >
              <h1>Add Appointment</h1>
              <label htmlFor="text">TITLE</label>
              <br />
              <input
                id="text"
                type="text"
                value={inputText}
                placeholder="Title"
                onChange={this.onInputText}
              />
              <br />
              <label htmlFor="date">DATE</label>
              <br />
              <input
                type="date"
                value={inputDate}
                onChange={this.onInputDate}
                id="date"
                placeholder="DD/MM/YYYY"
              />
              <br />
              <button type="submit" className="button" data-testid="button">
                Add
              </button>
            </form>
            <img
              className="appointment-img"
              src="https://assets.ccbp.in/frontend/react-js/appointments-app/appointments-img.png"
              alt="appointments"
              data-testid="appointments-image"
            />
          </div>
          <hr />
          <div className="app-starred">
            <h1>Appointments</h1>
            <br />
            <button
              className={`Starred ${filtereClassName}`}
              onClick={this.starred}
              data-testid="starred-button"
              type="button"
            >
              Starred
            </button>
          </div>
          <ul className="appointmentList">
            {filteredAppointmentsList.map(each => (
              <AppointmentItem
                toggleIsStarted={this.toggleIsStarted}
                key={each.id}
                each={each}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default Appointments
