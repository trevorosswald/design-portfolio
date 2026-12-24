'use client'

import { useId, useState, type CSSProperties } from 'react'

type Job = { company: string; role: string; dates: string }

/** Where I have worked, filed under the year each job started. */
const years: { year: string; jobs: Job[] }[] = [
  { year: '2026', jobs: [{ company: 'MyCarrier', role: 'Lead Product Designer', dates: 'Mar 2026 – Now' }] },
  { year: '2023', jobs: [{ company: 'Experian Health', role: 'Product Designer', dates: 'Dec 2023 – Mar 2026' }] },
  { year: '2021', jobs: [{ company: 'Bushel', role: 'Product Designer', dates: 'Nov 2021 – Sep 2023' }] },
]

function FolderIcon({ open }: { open: boolean }) {
  return <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <path d={open
      ? 'M2 12.5v-8a1 1 0 0 1 1-1h3L7.5 5H12a1 1 0 0 1 1 1v1M2 12.5 3.8 7.7A1 1 0 0 1 4.7 7h8.9a.8.8 0 0 1 .75 1.1L12.8 12.4a1 1 0 0 1-.95.6H2.5a.5.5 0 0 1-.5-.5Z'
      : 'M2 7h12M3 3.5h3L7.5 5H13a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z'} />
  </svg>
}

function YearFolder({ year, jobs }: { year: string; jobs: Job[] }) {
  const [open, setOpen] = useState(true)
  const panel = useId()
  return <li className="tree-branch">
    <button type="button" className="tree-folder" aria-expanded={open} aria-controls={panel}
      data-click-sound={open ? 'close' : 'open'} onClick={() => setOpen(!open)}>
      <FolderIcon open={open} />{year}
    </button>
    <div id={panel} className="tree-panel" data-open={open} inert={!open}>
      <ul>
        {jobs.map((job, index) => <li key={job.company} className="tree-branch" style={{ '--row': index } as CSSProperties}>
          <div className="index-row">
            <span className="row-title">{job.company}</span>
            <span className="row-note">{job.role}</span>
            <span className="row-meta">{job.dates}</span>
          </div>
        </li>)}
      </ul>
    </div>
  </li>
}

export default function ExperienceTree() {
  return <ul className="experience-tree">
    {years.map(group => <YearFolder key={group.year} {...group} />)}
  </ul>
}
