import { FadeInUp } from '../ui/Motion'
import { skillCategories } from '../../data/skills'

const rowOneSkills = [
  { name: 'React.js', level: 'Frontend', devicon: 'devicon-react-original colored' },
  { name: 'Python', level: 'Core', devicon: 'devicon-python-plain colored' },
  { name: 'JavaScript', level: 'Frontend', devicon: 'devicon-javascript-plain colored' },
  { name: 'FastAPI', level: 'Backend', devicon: 'devicon-fastapi-plain colored' },
  { name: 'Django REST', level: 'Backend', devicon: 'devicon-django-plain' },
  { name: 'Node.js', level: 'Backend', devicon: 'devicon-nodejs-plain colored' },
  { name: 'MongoDB', level: 'Database', devicon: 'devicon-mongodb-plain colored' },
  { name: 'Java', level: 'Core', devicon: 'devicon-java-plain colored' },
]

const rowTwoSkills = [
  { name: 'Scikit-learn', level: 'AI / ML', devicon: 'devicon-scikitlearn-plain colored' },
  { name: 'C++', level: 'Core', devicon: 'devicon-cplusplus-plain colored' },
  { name: 'Express.js', level: 'Backend', devicon: 'devicon-express-original' },
  { name: 'SQL', level: 'Database', devicon: 'devicon-mysql-plain colored' },
  { name: 'HTML5', level: 'Frontend', devicon: 'devicon-html5-plain colored' },
  { name: 'CSS3', level: 'Frontend', devicon: 'devicon-css3-plain colored' },
  { name: 'Git & GitHub', level: 'Tools', devicon: 'devicon-git-plain colored' },
  { name: 'Vite', level: 'Frontend', devicon: 'devicon-vitejs-plain colored' },
]

function MarqueeRow({ items, direction = 'left' }) {
  const trackClass = direction === 'left' ? 'marquee-track-left' : 'marquee-track-right'
  return (
    <div className="relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className={`${trackClass} gap-4`}>
        {[...items, ...items].map((skill, idx) => (
          <div
            key={`${skill.name}-${idx}`}
            className="bento-card rounded-xl px-5 py-3.5 flex items-center gap-3.5 min-w-[200px] shrink-0"
          >
            <i className={`${skill.devicon} text-2xl`} />
            <div>
              <p className="text-sm font-bold text-zinc-100 leading-tight">{skill.name}</p>
              <p className="font-mono-tech text-[10px] text-zinc-500 uppercase mt-0.5">
                {skill.level}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32 relative bg-transparent overflow-hidden px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <FadeInUp className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-zinc-400">
              Technology &amp; Expertise
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tighter text-zinc-100 leading-[1.08] mt-3 mb-4">
              BEYOND THE CODE.
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base max-w-2xl">
              An evolving collection of technologies, tools, and frameworks I use to transform ideas into functional digital experiences.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="bento-card rounded-xl px-4 py-2.5">
              <span className="font-mono-tech text-xs text-zinc-100 font-bold">25+</span>
              <span className="font-mono-tech text-[11px] text-zinc-400 ml-2">TECHNOLOGIES</span>
            </div>
            <div className="bento-card rounded-xl px-4 py-2.5">
              <span className="font-mono-tech text-xs text-zinc-100 font-bold">06</span>
              <span className="font-mono-tech text-[11px] text-zinc-400 ml-2">CORE DOMAINS</span>
            </div>
          </div>
        </FadeInUp>

        {/* Dual-Row Infinite Marquee */}
        <div className="mb-14 space-y-2">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono-tech text-[11px] text-zinc-500 uppercase tracking-wider">
              Continuous Stack Evolution
            </span>
            <span className="font-mono-tech text-[11px] text-zinc-500">HOVER TO PAUSE</span>
          </div>
          <MarqueeRow items={rowOneSkills} direction="left" />
          <MarqueeRow items={rowTwoSkills} direction="right" />
        </div>

        {/* Categorized Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((category, idx) => (
            <FadeInUp key={category.id} delay={idx * 0.05}>
              <div className="bento-card-hover rounded-2xl p-6 h-full">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-bold text-zinc-100">{category.label}</h3>
                  <span className="font-mono-tech text-[11px] text-zinc-500">
                    0{category.skills.length}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span key={skill.name} className="tech-pill">
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  )
}
