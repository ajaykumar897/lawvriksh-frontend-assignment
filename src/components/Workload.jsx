import React from 'react'
import '../App.css'

export default function Workload(){
  const people = ['Sam','Meldy','Ken','Dmitry','Vega','Kadin','Melm']
  return (
    <div>
      <div className="section-head">
        <h4>Projects Workload</h4>
        <div className="filters">Last 3 months</div>
      </div>

      <div className="workload-chart">
        {people.map((p,i) => {
          const height = 40 + (i%5)*18
          return (
            <div key={p} className="workload-col">
              <div className="bar" style={{height}} />
              <div className="muted small">{p}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
