import { useEffect, useState } from 'react'
import {
  Check,
  Circle,
  Database,
  Info,
  LoaderCircle,
  Mic,
  ScanLine,
  type LucideIcon,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import { portfolio, type LabIcon } from '../data/portfolio'
import { prefersReducedMotion } from '../lib/motion'

const icons: Record<LabIcon, LucideIcon> = {
  database: Database,
  mic: Mic,
  scan: ScanLine,
}

export default function AILab() {
  const workflows = portfolio.lab.workflows
  const [activeId, setActiveId] = useState(workflows[0].id)
  const [stage, setStage] = useState(-1)
  const [running, setRunning] = useState(false)

  const active = workflows.find((workflow) => workflow.id === activeId) ?? workflows[0]
  const stepCount = active.steps.length
  const done = stage >= stepCount
  const status = running ? 'Running' : done ? 'Complete' : 'Ready'
  const completed = Math.min(Math.max(stage, 0), stepCount)

  useEffect(() => {
    setStage(-1)
    setRunning(false)
  }, [activeId])

  useEffect(() => {
    if (!running) return
    if (stage >= stepCount) {
      setRunning(false)
      return
    }
    const timer = window.setTimeout(() => setStage((value) => value + 1), 850)
    return () => window.clearTimeout(timer)
  }, [running, stage, stepCount])

  const run = () => {
    if (running) return
    setStage(0)
    if (prefersReducedMotion()) {
      setStage(stepCount)
      return
    }
    setRunning(true)
  }

  return (
    <section className="section section-lab" id="ai-lab">
      <div className="section-inner">
        <SectionHeading
          eyebrow={portfolio.lab.eyebrow}
          title={portfolio.lab.title}
          lede={portfolio.lab.lede}
        />

        <div className="lab-grid">
          <div
            className="lab-list"
            role="group"
            aria-label="Simulated AI workflows"
            data-reveal
          >
            {workflows.map((workflow) => {
              const Icon = icons[workflow.icon]
              const selected = workflow.id === active.id
              return (
                <button
                  type="button"
                  key={workflow.id}
                  className={`lab-card${selected ? ' is-active' : ''}`}
                  aria-pressed={selected}
                  onClick={() => setActiveId(workflow.id)}
                >
                  <span className="lab-card-icon">
                    <Icon size={20} strokeWidth={1.45} aria-hidden="true" />
                  </span>
                  <span className="lab-card-text">
                    <strong>{workflow.title}</strong>
                    <small>{workflow.description}</small>
                  </span>
                  <span className="lab-tag">Simulation</span>
                </button>
              )
            })}
          </div>

          <div className="lab-console" data-reveal>
            <div className="console-bar">
              <span className="console-lights" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="console-path">ai-lab / {active.id}</span>
              <span className="console-badge">Simulated</span>
            </div>

            <div className="console-body" aria-busy={running}>
              <div className="console-status-row">
                <span className={`status-pill status-${status.toLowerCase()}`}>
                  <i className="status-dot" aria-hidden="true" />
                  {status}
                </span>
                <span className="console-step-count">
                  {completed} / {stepCount} steps
                </span>
              </div>

              <h3>{active.title}</h3>
              <p className="console-desc">{active.description}</p>

              <div className="console-input">
                <span>Input</span>
                <p>{active.input}</p>
              </div>

              <ol className="console-steps">
                {active.steps.map((step, index) => {
                  const isComplete = done || stage > index
                  const isActive = running && stage === index
                  return (
                    <li
                      key={step}
                      className={`${isComplete ? 'is-complete' : ''}${
                        isActive ? ' is-running' : ''
                      }`}
                    >
                      <span className="step-marker" aria-hidden="true">
                        {isComplete ? (
                          <Check size={12} strokeWidth={2} />
                        ) : isActive ? (
                          <LoaderCircle
                            className="step-spinner"
                            size={13}
                            strokeWidth={1.8}
                          />
                        ) : (
                          <Circle size={8} strokeWidth={1.5} />
                        )}
                      </span>
                      <span>{step}</span>
                    </li>
                  )
                })}
              </ol>

              <div className="console-output" aria-live="polite" aria-atomic="true">
                {done ? (
                  <>
                    <span>Output</span>
                    <p>{active.output}</p>
                  </>
                ) : (
                  <p className="console-placeholder">
                    {running
                      ? 'Working through the pipeline…'
                      : 'Run the simulation to see the pipeline.'}
                  </p>
                )}
              </div>

              <div className="console-footer">
                <button
                  type="button"
                  className="btn btn-primary lab-run"
                  onClick={run}
                  disabled={running}
                >
                  {running ? 'Running…' : done ? 'Run again' : 'Run simulation'}
                </button>
                <p className="console-disclaimer">
                  <Info size={13} strokeWidth={1.6} aria-hidden="true" />
                  {portfolio.lab.disclaimer}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
