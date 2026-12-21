import { imagePath } from '../images'
import React from 'react'
import { intro, questions } from '../data'

export default function WhyUs() {
  return (
    <section className="columns why">
      <div>
        <h3>{intro[0]} <strong>{intro[1]}</strong></h3>
        <p>{intro[2]}</p>
        {questions.map(([number, question, answer], index) => (
          <details key={number} name="questions" open={index === 0}>
            <summary><strong>{number}</strong> {question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
      <img src={imagePath('why-us.jpg')} alt="Team collaborating in the office" />
    </section>
  )
}
