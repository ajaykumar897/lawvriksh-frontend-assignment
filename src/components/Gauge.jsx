import React, {useEffect, useRef} from 'react'
import '../App.css'

export default function Gauge({percent=72, totals}){
  const circleRef = useRef(null)

  useEffect(() => {
    const circle = circleRef.current
    const radius = 16
    const circumference = 2 * Math.PI * radius
    const offset = circumference - (percent/100) * circumference
    if (circle) {
      circle.style.strokeDasharray = `${circumference} ${circumference}`
      circle.style.strokeDashoffset = circumference
      setTimeout(() => { circle.style.strokeDashoffset = offset }, 50)
    }
  }, [percent])

  return (
    <div className="gauge-wrap">
      <svg viewBox="0 0 36 36" className="gauge-svg">
        <path className="gauge-bg" d="M18 2a16 16 0 1 1 0 32" />
        <path ref={circleRef} className="gauge-arc" d="M18 2a16 16 0 1 1 0 32" />
      </svg>
      <div className="gauge-number">{percent}%</div>
      <div className="muted small">Completed</div>

      <div className="gauge-stats">
        <div>{totals.total} Total</div>
        <div className="green">{totals.completed} Completed</div>
        <div className="amber">{totals.delayed} Delayed</div>
      </div>
    </div>
  )
}
