import { useState, useRef, useEffect } from 'react'
import { MessageSquare, X, Send } from 'lucide-react'
import { personalInfo } from '../data/personalInfo'
import { projects, workbenchProjects } from '../data/projects'
import { skillCategories } from '../data/skills'

const suggestions = [
  'Tell me about RepoPilot AI',
  'Smart User Management (SUMS)',
  'What is his tech stack?',
  'How can I contact him?',
]

const allProjects = [...projects, ...workbenchProjects]

function replyToQuery(q) {
  const s = q.toLowerCase()
  if (/(repopilot|repo pilot|tree-sitter|qdrant)/.test(s)) {
    const p = projects.find((x) => x.id === 'repopilot-ai')
    if (p) return `**${p.title}**: ${p.description} Built with ${p.tech.join(', ')}.`
  }
  if (/(sums|smart user)/.test(s)) {
    const p = projects.find((x) => x.id === 'sums')
    if (p) return `**${p.title}**: ${p.description} Built with ${p.tech.join(', ')}.`
  }
  if (/(api engine|dynamic api|playwright)/.test(s)) {
    const p = projects.find((x) => x.id === 'api-engine')
    if (p) return `**${p.title}**: ${p.description} Built with ${p.tech.join(', ')}.`
  }
  if (/(docly|ieee)/.test(s)) {
    const p = projects.find((x) => x.id === 'docly')
    if (p) return `**${p.title} (Collaboration Project)**: ${p.description} Built with ${p.tech.join(', ')}.`
  }
  if (/(assistant|voice|speech|pyttsx3)/.test(s)) {
    const p = projects.find((x) => x.id === 'ai-virtual-assistant')
    if (p) return `**${p.title}**: ${p.description} Built with ${p.tech.join(', ')}.`
  }
  if (/(news|android)/.test(s)) {
    return '**News Application (Android)**: Native Android Java news reader (Min SDK 24, Target SDK 34) integrating NewsAPI with RecyclerView cards and an in-app WebView.'
  }
  if (/(library|agc)/.test(s)) {
    return '**AGC Library Management System**: Single-file HTML5/CSS3/Vanilla JS web app featuring catalog management, live search, borrow/return workflows, and localStorage persistence.'
  }
  for (const p of allProjects) {
    const title = p.title || p.name || ''
    const idText = p.id ? p.id.replace(/-/g, ' ') : ''
    if ((title && s.includes(title.toLowerCase())) || (idText && s.includes(idText))) {
      const desc = p.description || p.what || ''
      const stack = Array.isArray(p.tech) ? p.tech.join(', ') : p.stack || ''
      return `**${title}**: ${desc} Built with ${stack}.`
    }
  }
  if (/(cognifyz|experience|work history|intern)/.test(s) && !/(available|open to|hire)/.test(s)) {
    return '**Cognifyz Technologies (Full-Stack Development Intern, 2026)**: Completed all 8 progressive engineering tasks building the Smart User Management System (SUMS) with React 18, Node.js/Express, MongoDB, JWT RBAC, GitHub OAuth & Redis.'
  }
  if (/(docly|rag|research|ieee)/.test(s)) {
    return '**Docly (Collaboration Project)**: An Advanced RAG research platform evaluating multi-column PDF retrieval across 50 IEEE benchmark papers with ChromaDB HNSW and Groq Llama 3.3 70B (96.4% faithfulness score, >300 tok/s, [Page N] citations). Also check out **RepoPilot AI** for multi-language codebase RAG.'
  }
  if (/(skill|stack|tech|python|react|django|fastapi|typescript|redis|java)/.test(s)) {
    return skillCategories.map((c) => `**${c.label}**: ${c.skills.map((k) => k.name).join(', ')}`).join('\n')
  }
  if (/(hire|intern|available|contact|email|phone|reach)/.test(s)) {
    return `${personalInfo.availability}! Reach Devanshu directly via the Contact form (#contact), email ${personalInfo.social.email}, or phone ${personalInfo.social.phone}.`
  }
  if (/(educat|college|degree|study|b\.tech)/.test(s)) {
    return `${personalInfo.education.degree} at ${personalInfo.education.institution} (${personalInfo.education.period}).`
  }
  if (/(resume|cv|pdf)/.test(s)) {
    return `You can view or download Devanshu's full resume PDF at /Devanshu_Thakur_Resume.pdf or click "Resume ↗" in the top bar.`
  }
  return `I can tell you about Devanshu's 9 GitHub repositories (RepoPilot AI, Dynamic API Engine, SUMS, ClearSpeak, Dropix, Docly, News App, AGC Library), his Cognifyz internship, tech stack, or how to reach him.`
}

export default function PortfolioChat() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: "Hi! I'm Devanshu's portfolio assistant. Ask me about his AI/ML projects, tech stack, education, or availability.",
    },
  ])
  const [input, setInput] = useState('')
  const logRef = useRef(null)

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight
  }, [messages, open])

  const send = (txt) => {
    const clean = (txt || '').trim()
    if (!clean) return
    const answer = replyToQuery(clean)
    setMessages((prev) => [...prev, { role: 'user', text: clean }, { role: 'bot', text: answer }])
    setInput('')
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-[120]">
      {open && (
        <section
          role="dialog"
          aria-label="Portfolio Assistant"
          className="mb-3 w-[min(360px,calc(100vw-32px))] bg-[#fffbea] text-[#0b0b09] border-2 border-[#0b0b09] shadow-[8px_8px_0_#0b0b09] flex flex-col max-h-[72dvh] sm:max-h-[520px]"
        >
          {/* Window Bar */}
          <div className="bg-[#ffe98a] border-b-2 border-[#0b0b09] px-3 py-2 flex items-center justify-between font-mono text-[11px] font-bold uppercase">
            <span>Devanshu.AI // Assistant</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="w-6 h-6 border border-[#0b0b09] bg-white hover:bg-[#0b0b09] hover:text-[#3bff5b] flex items-center justify-center"
              aria-label="Close assistant"
            >
              <X size={14} />
            </button>
          </div>

          {/* Messages */}
          <div ref={logRef} className="p-3.5 space-y-2.5 overflow-y-auto flex-1 max-h-[300px] text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`p-2.5 border border-[#0b0b09] leading-relaxed whitespace-pre-line ${
                  m.role === 'user'
                    ? 'bg-[#0b0b09] text-[#3bff5b] ml-8 text-right'
                    : 'bg-white text-[#0b0b09] mr-6 shadow-[3px_3px_0_#3bff5b]'
                }`}
              >
                {m.text.replace(/\*\*/g, '')}
              </div>
            ))}
          </div>

          {/* Quick Suggestions */}
          <div className="px-3 pb-2 flex flex-wrap gap-1.5">
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => send(s)}
                className="font-mono text-[10px] border border-[#0b0b09] bg-white hover:bg-[#3bff5b] px-2 py-1 transition-colors"
              >
                {s}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              send(input)
            }}
            className="border-t-2 border-[#0b0b09] flex bg-white"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills..."
              className="flex-1 px-3 py-2.5 text-sm outline-none bg-transparent text-[#0b0b09]"
            />
            <button
              type="submit"
              aria-label="Send"
              className="bg-[#3bff5b] border-l-2 border-[#0b0b09] px-3.5 hover:bg-[#0b0b09] hover:text-[#3bff5b] transition-colors"
            >
              <Send size={15} />
            </button>
          </form>
        </section>
      )}

      {/* Launcher Button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle Portfolio Assistant"
        className="w-14 h-14 bg-[#0b0b09] text-[#3bff5b] border-2 border-[#0b0b09] shadow-[5px_5px_0_#3bff5b] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0_#3bff5b] transition-all flex items-center justify-center relative ml-auto"
      >
        <MessageSquare size={22} />
        <span className="w-3 h-3 bg-[#3bff5b] border-2 border-[#0b0b09] absolute -top-1 -right-1" />
      </button>
    </div>
  )
}
