import { useState } from 'react'
import Calendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css'
import './App.css'
import homeDentist from './assets/homedentist.jpg'
import dentalExam from './assets/dental exam.jpg'
import dentalCleaning from './assets/dental cleaning.jpg'
import dentalFillings from './assets/fillings.jpg'
import rootCanal from './assets/root canal.jpg'

const services = ['Dental Exam', 'Dental Cleaning', 'Dental Fillings', 'Root Canal']

const serviceCards = [
  {
    name: 'Dental Exam',
    description: 'Comprehensive oral health check.',
    detailsDescription: 'A dental exam is a routine check-up used to evaluate your teeth, gums, and overall oral health.',
    benefits: [
      'Detects dental problems early',
      'Checks teeth, gums, and oral health',
      'Helps prevent future dental issues'
    ],
    duration: '30–45 minutes',
    price: '$100',
    image: dentalExam
  },
  {
    name: 'Dental Cleaning',
    description: 'Professional teeth cleaning.',
    detailsDescription: 'A dental cleaning removes plaque and tartar buildup to help keep your teeth and gums healthy.',
    benefits: [
      'Removes plaque and tartar',
      'Helps prevent cavities and gum disease',
      'Leaves teeth feeling clean and fresh'
    ],
    duration: '45–60 minutes',
    price: '$150',
    image: dentalCleaning
  },
  {
    name: 'Dental Fillings',
    description: 'Repair cavities and damaged teeth.',
    detailsDescription: 'Dental fillings are used to repair teeth affected by cavities or minor damage.',
    benefits: [
      'Repairs cavities',
      'Restores tooth function',
      'Helps prevent further tooth damage'
    ],
    duration: '30–60 minutes',
    price: '$250',
    image: dentalFillings
  },
  {
    name: 'Root Canal',
    description: 'Treatment for infected teeth.',
    detailsDescription: 'A root canal is a procedure used to treat an infected or damaged tooth.',
    benefits: [
      'Relieves pain',
      'Saves the natural tooth',
      'Prevents infection from spreading'
    ],
    duration: '60–90 minutes',
    price: '$1,000',
    image: rootCanal
  }
]

const timeSlots = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
  '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM',
  '6:00 PM', '6:30 PM', '7:00 PM'
]

function App() {
  const [page, setPage] = useState('home')
  const [selectedService, setSelectedService] = useState(null)
  const [selectedDate, setSelectedDate] = useState(null)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: '',
    time: ''
  })

  const minDate = new Date(2026, 5, 1)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const formatDate = (date) => {
    if (!date) return ''
    return date.toLocaleDateString('en-CA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const openServiceDetails = (service) => {
    setSelectedService(service)
    setPage('serviceDetails')
  }

  const bookSelectedService = (serviceName) => {
    setFormData({ ...formData, service: serviceName })
    setPage('appointment')
  }

  const isFormComplete =
    formData.firstName.trim() !== '' &&
    formData.lastName.trim() !== '' &&
    formData.email.trim() !== '' &&
    formData.phone.trim() !== '' &&
    formData.service.trim() !== '' &&
    formData.time.trim() !== '' &&
    selectedDate !== null

  const handleBookAppointment = () => {
    if (isFormComplete) {
      setPage('confirmation')
    }
  }

  return (
    <div className="site-wrapper">
      <nav className="navbar navbar-expand-lg navbar-dark main-navbar">
        <div className="container nav-container">
          <button className="navbar-brand brand-name nav-button-brand" onClick={() => setPage('home')}>
            <span className="tooth-icon">🦷</span>
            Healthy Smiles Dental Clinic
          </button>

          <div className="navbar-nav ms-auto nav-links">
            <button onClick={() => setPage('home')}>Home</button>
            <button onClick={() => setPage('services')}>Services</button>
            <button onClick={() => setPage('appointment')}>Book Appointment</button>
            <button onClick={() => setPage('contact')}>Contact Us</button>
          </div>
        </div>
      </nav>

      {page === 'home' && (
        <main className="home-section">
          <div className="container home-content">
            <div className="row align-items-center justify-content-center">
              <div className="col-md-5 text-center">
                <img src={homeDentist} alt="Dentist with family" className="home-image" />
              </div>

              <div className="col-md-5 home-text">
                <h1>Healthy Smiles for the Whole Family</h1>
                <p>Offering professional dental care in Ottawa for patients of all ages.</p>

                <div className="button-row">
                  <button className="primary-btn" onClick={() => setPage('appointment')}>
                    Book Appointment
                  </button>
                  <button className="secondary-btn" onClick={() => setPage('services')}>
                    View Services
                  </button>
                </div>
              </div>
            </div>
          </div>

          <Footer />
        </main>
      )}

      {page === 'services' && (
        <main className="services-section">
          <div className="services-container">
            <h1>Our Dental Services</h1>

            <div className="services-grid">
              {serviceCards.map((service) => (
                <div className="service-card" key={service.name}>
                  <h2>{service.name}</h2>
                  <img src={service.image} alt={service.name} className="service-image" />
                  <p>{service.description}</p>
                  <p className="service-price">Price: {service.price}</p>
                  <button
                    className="view-details-btn"
                    type="button"
                    onClick={() => openServiceDetails(service)}
                  >
                    View Details
                  </button>
                </div>
              ))}
            </div>
          </div>

          <Footer />
        </main>
      )}

      {page === 'serviceDetails' && selectedService && (
        <main className="service-details-section">
          <div className="service-details-container">
            <div className="service-details-text">
              <h1>{selectedService.name}</h1>

              <h2>Description:</h2>
              <p>{selectedService.detailsDescription}</p>

              <h2>Benefits:</h2>
              <ul>
                {selectedService.benefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>

              <h2>Duration:</h2>
              <p>{selectedService.duration}</p>

              <h2>Price:</h2>
              <p>{selectedService.price}</p>
            </div>

            <div className="service-details-visual">
              <img
                src={selectedService.image}
                alt={selectedService.name}
                className="service-details-image"
              />

              <button
                className="service-book-btn"
                onClick={() => bookSelectedService(selectedService.name)}
              >
                Book Appointment
              </button>
            </div>
          </div>

          <Footer />
        </main>
      )}

      {page === 'appointment' && (
        <main className="appointment-section">
          <div className="appointment-container">
            <h1>Book an Appointment</h1>
            <p className="appointment-subtitle">
              Fill out the form below to schedule your appointment.
            </p>

            <div className="appointment-grid">
              <div className="form-column">
                <FormInput label="First Name" name="firstName" value={formData.firstName} onChange={handleChange} />
                <FormInput label="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} />
                <FormInput label="Email" name="email" value={formData.email} onChange={handleChange} />
                <FormInput label="Phone Number" name="phone" value={formData.phone} onChange={handleChange} />

                <label htmlFor="service">Service</label>
                <select id="service" name="service" value={formData.service} onChange={handleChange}>
                  <option value="">Select a Service</option>
                  {services.map((service) => (
                    <option key={service} value={service}>{service}</option>
                  ))}
                </select>
              </div>

              <div className="calendar-column">
                <p className="calendar-instruction">Choose a date in the calendar:</p>

                <Calendar
                  onChange={setSelectedDate}
                  value={selectedDate}
                  minDate={minDate}
                  calendarType="gregory"
                  className="appointment-calendar"
                />

                <label htmlFor="selectedDate">Selected Date</label>
                <input
                  id="selectedDate"
                  type="text"
                  value={formatDate(selectedDate)}
                  readOnly
                />

                <label htmlFor="time">Time</label>
                <select id="time" name="time" value={formData.time} onChange={handleChange}>
                  <option value="">Select a Time</option>
                  {timeSlots.map((time) => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              className="book-wide-btn"
              onClick={handleBookAppointment}
              disabled={!isFormComplete}
            >
              Book Appointment
            </button>
          </div>

          <Footer />
        </main>
      )}

      {page === 'confirmation' && (
        <main className="confirmation-section">
          <div className="confirmation-container">
            <h1>Appointment Confirmed</h1>

            <p className="confirmation-message">
              Your appointment has been successfully booked!
            </p>

            <div className="appointment-details">
              <h2>Appointment Details</h2>

              <p><strong>First Name:</strong> {formData.firstName}</p>
              <p><strong>Last Name:</strong> {formData.lastName}</p>
              <p><strong>Email:</strong> {formData.email}</p>
              <p><strong>Phone Number:</strong> {formData.phone}</p>
              <p><strong>Service:</strong> {formData.service}</p>
              <p><strong>Date:</strong> {formatDate(selectedDate)}</p>
              <p><strong>Time:</strong> {formData.time}</p>
            </div>

            <p className="email-message">
              An email has been sent to you with all your appointment details.
            </p>

            <button className="return-home-btn" onClick={() => setPage('home')}>
              Return to Home Page
            </button>
          </div>

          <Footer />
        </main>
      )}

      {page === 'contact' && (
        <main className="contact-section">
          <div className="contact-container">
            <h1>Contact Us</h1>

            <p className="contact-intro">
              If you have any questions or concerns, please do not hesitate to contact us.
              We will respond as soon as possible.
            </p>

            <div className="contact-box">
              <div className="contact-item">
                <i className="bi bi-geo-alt-fill"></i>
                <span>800 King Edward Avenue, Ottawa, ON K1N 1A2</span>
              </div>

              <div className="contact-item">
                <i className="bi bi-telephone-fill"></i>
                <span>(613) 562-5700</span>
              </div>

              <div className="contact-item">
                <i className="bi bi-envelope-fill"></i>
                <span>info@healthysmiles.ca</span>
              </div>

              <div className="contact-item">
                <i className="bi bi-clock-fill"></i>
                <span>Monday – Sunday: 9:00 AM – 7:00 PM</span>
              </div>
            </div>
          </div>

          <Footer />
        </main>
      )}
    </div>
  )
}

function FormInput({ label, name, value, onChange }) {
  return (
    <>
      <label htmlFor={name}>{label}</label>
      <input id={name} type="text" name={name} value={value} onChange={onChange} />
    </>
  )
}

function Footer() {
  return <footer className="footer">Designed by Youssouf Salah</footer>
}

export default App