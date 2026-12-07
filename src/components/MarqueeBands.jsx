import { personalInfo } from '../data/personalInfo'

function Track({ items, sep, reverse = false }) {
  const repeated = [...items, ...items, ...items, ...items]
  return (
    <div className={`band-track ${reverse ? 'reverse' : ''}`}>
      {repeated.map((item, i) => (
        <span key={i} className="inline-flex items-center gap-6">
          <span>{item}</span>
          <b>{sep}</b>
        </span>
      ))}
    </div>
  )
}

export default function MarqueeBands() {
  return (
    <div className="bands" aria-hidden="true">
      <div className="band band-ink">
        <Track items={personalInfo.marquee.tech} sep="✦" />
      </div>
      <div className="band band-neon">
        <Track items={personalInfo.marquee.mottos} sep="■" reverse />
      </div>
    </div>
  )
}
