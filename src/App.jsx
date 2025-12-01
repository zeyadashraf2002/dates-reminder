import './App.css'
import { Container } from 'react-bootstrap'
import Person from './components/Person.jsx'
import DatesCount from './components/DatesCount.jsx'
import { use, useEffect, useState } from 'react'
import person from './dummyData.js'
import Buttnss from './components/Bottnss.jsx'

function App() {

  const [personDate , setPersonDate] = useState(person)

  const deleteAllDates = () => {
    setPersonDate([])
  }
  const viewAllDates = () => {
    setPersonDate(person)
  }
useEffect(() => {
  setPersonDate([])
}, [])
  return (
    <>
      <Container className='py-5'>
        <h1 className="text-center mt-5">Dates Reminder App</h1>

        <DatesCount person={personDate} />
        <Person person={personDate} />
        <Buttnss onDelete={deleteAllDates} onView={viewAllDates} />
      </Container>
    </>
  )
}

export default App
