
import { useEffect, useState } from 'react'
import styles from './App.module.css'
import Keyboard from "./components/Keyboard"
import Screen from "./components/Screen"

function App() {
  const [valueOnScreen, setValueOnScreen] = useState('')
  const [operator, setOperator] = useState('')
  const [prev, setPrev] = useState('')
  const [reset, setReset] = useState(false)

  const updateOperator = (o) => {
    setOperator(o)
    setReset(true)
    setPrev(valueOnScreen)
    setValueOnScreen('')
    console.log('updateOperator')
    math()
  }

  const math = () => {
    if (valueOnScreen !== '' && prev !== '') {
      if (operator === '+') {
        const sumResult = parseInt(prev) + parseInt(valueOnScreen)
        setValueOnScreen(sumResult)
        setOperator('')
        setPrev(sumResult)
      }
      if (operator === '-') {
        const subtractionResult = parseInt(prev) - parseInt(valueOnScreen)
        setValueOnScreen(subtractionResult)
        setOperator('')
        setPrev(subtractionResult)
      }
      if (operator === '*') {
        const multiplicationResult = parseInt(prev) * parseInt(valueOnScreen)
        setValueOnScreen(multiplicationResult)
        setOperator('')
        setPrev(multiplicationResult)
      }
      if (operator === '/') {
        const divisionResult = parseInt(prev) * parseInt(valueOnScreen)
        setValueOnScreen(divisionResult)
        setOperator('')
        setPrev(divisionResult)
      }
    }
  }

  return (
    <main className={styles.calculator}>
      <Screen
        math={math}
        updateOperator={updateOperator}
        reset={reset}
        setReset={setReset}
        setOperator={setOperator}
        valueOnScreen={valueOnScreen}
        setValueOnScreen={setValueOnScreen}
      />
      <Keyboard />
    </main>
  )
}

export default App
