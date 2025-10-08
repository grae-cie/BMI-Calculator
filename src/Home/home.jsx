import React, { useState } from 'react'
import './home.css'

function Home() {
  const [height, setHeight] = useState("")
  const [weight, setWeight] = useState("")
  const [output, setOutput] = useState("")

  const calculateBMI = () => {
    if (!height || !weight) {
      setOutput("Please input your Height and Weight");
      return;
    }
    const h = parseFloat(height) / 100
    const w = parseFloat(weight)

    const total = (w / (h * h)).toFixed(1)

    if (total < 18.5) {
      setOutput(`Your BMI is ${total} → You are UNDERWEIGHT!`)
    } else if (total < 25.0) {
      setOutput(`Your BMI is ${total} → You are NORMAL!`)
    } else if (total < 30.0) {
      setOutput(`Your BMI is ${total} → You are OVERWEIGHT!`)
    } else if (total < 35.0) {
      setOutput(`Your BMI is ${total} → You are OBESE!`)
    } else {
      setOutput(`Your BMI is ${total} → You are EXTREMELY OBESE!`)
    }

    setHeight("")
    setWeight("")
  }

  const resetForm = () => {
    setHeight("")
    setWeight("")
    setOutput("")
  }

  return (
    <div className='page-wrapper'>
      <div className='container-div'>
        <h1>BMI Calculator</h1>

        <label htmlFor="height-input">Input your height (cm):</label>
        <input
          type="number"
          step="0.01"
          id="height-input"
          value={height}
          placeholder='e.g 150cm'
          onChange={(e) => setHeight(e.target.value)}
        />

        <label htmlFor="weight-input">Input your weight (kg):</label>
        <input
          type="number"
          step="0.1"
          id="weight-input"
          value={weight}
          placeholder='e.g 50kg'
          onChange={(e) => setWeight(e.target.value)}
        />

        <div>
          <button type="button" className="submit" onClick={calculateBMI}>
            Submit
          </button>
          <button type="reset" className="reset" onClick={resetForm}>
            Reset
          </button>
        </div>

        {output && <p className="result">{output}</p>}
      </div>
    </div>
  )
}

export default Home
