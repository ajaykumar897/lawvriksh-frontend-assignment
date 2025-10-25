import React from 'react'
import '../App.css'

export default function TodayTasks({tasks}){
  return (
    <div>
      <div className="section-head">
        <h3>Today task</h3>
        <div className="filters">All</div>
      </div>

      <ul className="task-list">
        {tasks.map(t => (
          <li key={t.id} className="task-row">
            <div className="bullet" />
            <div>
              <div>{t.text}</div>
              <div className="muted small">{t.state}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
