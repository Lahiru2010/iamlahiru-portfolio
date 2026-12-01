'use client'

import { profile, RESUME_URL } from '@/data/profile'

const ICON_FILE = { jq: 'jquery' }
const techIcon = (icon) => `/images/techs/portfolio/${ICON_FILE[icon] || icon}.png`

function Tech({ items }) {
  return (
    <ul className="ws-tech">
      {items.map((t) => (
        <li key={t.label}>
          {t.icon ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={techIcon(t.icon)} alt="" width="24" height="24" />
          ) : (
            <span className="ws-tech__dot" aria-hidden="true" />
          )}
          {t.label}
        </li>
      ))}
    </ul>
  )
}

export default function Inspector({ project, onClear, onPreview }) {
  if (!project) {
    return (
      <div className="ws-insp">
        <div>
          <p className="ws-insp__label">Selection</p>
          <p className="ws-insp__name">{profile.name}</p>
        </div>
        <div className="ws-insp__props">
          <div><span>Role</span><strong>{profile.role}</strong></div>
          <div><span>Experience</span><strong>{profile.experience}</strong></div>
          <div className="ws-insp__wide"><span>Location</span><strong>{profile.location}</strong></div>
        </div>
        <div>
          <p className="ws-insp__label">Fill</p>
          <div className="ws-swatches">
            {profile.palette.map((c) => (
              <span key={c} style={{ background: c }} title={c} />
            ))}
          </div>
        </div>
        <div>
          <p className="ws-insp__label">Skills</p>
          <ul className="ws-tags">
            {profile.skills.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <p className="ws-insp__hint">Tip: click any project frame on the canvas to inspect it.</p>
        <div className="ws-insp__export">
          <p className="ws-insp__label">Export</p>
          <a className="ws-btn ws-btn--outline ws-btn--block" href={RESUME_URL} target="_blank" rel="noopener noreferrer">
            Résumé · PDF
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="ws-insp">
      <div className="ws-insp__head">
        <div>
          <p className="ws-insp__label">Selection · Frame</p>
          <p className="ws-insp__name">{project.title}</p>
          <p className="ws-insp__sub">{project.subTitle}</p>
        </div>
        <button type="button" className="ws-icon-btn" onClick={onClear} aria-label="Clear selection">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <p className="ws-insp__desc">{project.description}</p>

      <div>
        <p className="ws-insp__label">Primary colours</p>
        <ul className="ws-swatches ws-swatches--named">
          {project.primaryColors.map((c) => (
            <li key={c}>
              <span style={{ background: c }} />
              {c}
            </li>
          ))}
        </ul>
      </div>

      {project.designTech.length > 0 && (
        <div>
          <p className="ws-insp__label">Design</p>
          <Tech items={project.designTech} />
        </div>
      )}
      {project.devTech.length > 0 && (
        <div>
          <p className="ws-insp__label">Front-end</p>
          <Tech items={project.devTech} />
        </div>
      )}

      <div className="ws-insp__export">
        {(project.image || project.prototype) && (
          <button type="button" className="ws-btn ws-btn--accent ws-btn--block" onClick={() => onPreview(project)}>
            {project.prototype ? 'Try the live prototype' : 'View full preview'}
          </button>
        )}
        {project.prototype ? (
          <a className="ws-btn ws-btn--outline ws-btn--block" href={project.prototype} target="_blank" rel="noopener noreferrer">
            Open prototype in new tab ↗
          </a>
        ) : project.referenceLink ? (
          <a className="ws-btn ws-btn--outline ws-btn--block" href={project.referenceLink} target="_blank" rel="noopener noreferrer">
            Visit live site ↗
          </a>
        ) : (
          <p className="ws-insp__hint">No public link for this project.</p>
        )}
      </div>
    </div>
  )
}
