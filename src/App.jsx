import React from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import OverviewCards from './components/OverviewCards'
import ProjectSummary from './components/ProjectSummary'
import Gauge from './components/Gauge'
import TodayTasks from './components/TodayTasks'
import Workload from './components/Workload'
import { projects, overview, tasks } from './data/mock'

export default function App() {
  return (
    <div className="app-root">
      <Sidebar />
      <main className="main-content">
        <Header />
        <h1 className="page-title">Dashboard</h1>

        <OverviewCards data={overview} />

        <section className="grid grid-3">
          <div className="card large">
            <ProjectSummary projects={projects} />
          </div>

          <aside className="card small">
            <Gauge percent={72} totals={{total:95, completed:26, delayed:35, ongoing:35}} />
            <div style={{marginTop: 20}}>
              <Workload />
            </div>
          </aside>
        </section>

        <section className="grid grid-2" style={{marginTop:20}}>
          <div className="card">
            <TodayTasks tasks={tasks} />
          </div>
          <div className="card">
            <Workload type="detailed" />
          </div>
        </section>
      </main>
    </div>
  )
}
