import React from 'react'
import '../App.css'

function Card({children}){ return <div className="small-card">{children}</div> }

export default function OverviewCards({data}){
  return (
    <div className="overview-cards">
      <Card>
        <div className="muted">Total revenue</div>
        <div className="big">{data.revenue}</div>
        <div className="muted small">12% increase from last month</div>
      </Card>
      <Card>
        <div className="muted">Projects</div>
        <div className="big">95 /100</div>
        <div className="muted small">10% decrease from last month</div>
      </Card>
      <Card>
        <div className="muted">Time spent</div>
        <div className="big">{data.timeSpent}</div>
        <div className="muted small">8% increase from last month</div>
      </Card>
      <Card>
        <div className="muted">Resources</div>
        <div className="big">{data.resources}</div>
        <div className="muted small">2% increase from last month</div>
      </Card>
    </div>
  )
}
