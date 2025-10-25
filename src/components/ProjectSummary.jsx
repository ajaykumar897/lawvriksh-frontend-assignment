import React from 'react'
import '../App.css'

export default function ProjectSummary({projects}){
  return (
    <div>
      <div className="section-head">
        <h2>Project summary</h2>
        <div className="filters">Filters</div>
      </div>

      <table className="proj-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Project manager</th>
            <th>Due date</th>
            <th>Status</th>
            <th>Progress</th>
          </tr>
        </thead>
        <tbody>
          {projects.map(p => (
            <tr key={p.name} className="table-row">
              <td>{p.name}</td>
              <td>{p.manager}</td>
              <td>{p.due}</td>
              <td><span className={`status ${p.status.replace(/\s/g,'').toLowerCase()}`}>{p.status}</span></td>
              <td>
                <div className="progress-bar">
                  <div className="progress-fill" style={{width: `${p.progress}%`}} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
