import { useState } from 'react'
import { ArrowUpRight, Check, ChevronLeft, MessageSquareText, MoreHorizontal, Send, X } from 'lucide-react'
import './ChatbotWidget.css'

type ChatMessage = { text: string; from: 'bot' | 'user' }
const quickReplies = [
  '❓ Tengo una pregunta',
  '📞 Quiero reportar un problema',
  '💡 Quiero sugerir una nueva función',
  '🛠️ Quiero solicitar servicios de implementación',
]

export default function ChatbotWidget({ onClose }: { onClose: () => void }) {
  const [view, setView] = useState<'home' | 'messages'>('home')
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([
    { from: 'bot', text: 'Hola Eleyas 👋\n¿Cómo podemos ayudarte hoy?' },
  ])

  const sendMessage = (text = draft) => {
    const message = text.trim()
    if (!message) return
    setMessages(current => [...current, { from: 'user', text: message }])
    setDraft('')
    setView('messages')
  }

  return <section className="chatbot-widget" aria-label="Chatbot CRM">
    {view === 'home' ? <>
      <div className="chatbot-welcome"><div className="chatbot-avatars"><span>G</span><span>E</span></div><button className="chatbot-close" aria-label="Cerrar chatbot" onClick={onClose}><X size={17} /></button><h2>Hola Eleyas 👋<br />¿Cómo podemos<br />ayudarte?</h2></div>
      <div className="chatbot-home-content"><form className="chatbot-compose" onSubmit={event => { event.preventDefault(); sendMessage() }}><input value={draft} onChange={event => setDraft(event.target.value)} placeholder="Envíanos un mensaje" aria-label="Escribe un mensaje" /><button aria-label="Enviar mensaje"><Send size={16} fill="currentColor" /></button></form><div className="chatbot-links">{['Help Center', 'Video Tutorials', 'Ask the community'].map(label => <button key={label} onClick={() => { setMessages(current => [...current, { from: 'user', text: label }]); setView('messages') }}>{label}<ArrowUpRight size={15} /></button>)}</div></div>
      <footer className="chatbot-tabs"><button className="selected" onClick={() => setView('home')}><span className="chatbot-home-icon">⌂</span>Inicio</button><button onClick={() => setView('messages')}><MessageSquareText size={20} />Mensajes</button></footer>
    </> : <>
      <header className="chatbot-message-header"><button aria-label="Volver" onClick={() => setView('home')}><ChevronLeft size={18} /></button><span className="chatbot-bot-icon"><Check size={18} /></span><span className="chatbot-bot-name"><b>CRM Bot</b><small>El equipo también puede ayudar</small></span><button aria-label="Más opciones"><MoreHorizontal size={19} /></button><button aria-label="Cerrar chatbot" onClick={onClose}><X size={17} /></button></header>
      <div className="chatbot-conversation"><div className="chatbot-message-list">{messages.map((message, index) => <div className={`chatbot-message ${message.from}`} key={`${index}-${message.text}`}><p>{message.text}</p>{message.from === 'bot' && index === 0 && <small>CRM Bot · AI Agent · Ahora</small>}</div>)}</div><div className="chatbot-quick-replies">{quickReplies.map(reply => <button key={reply} onClick={() => sendMessage(reply)}>{reply}</button>)}</div></div>
      <form className="chatbot-reply-compose" onSubmit={event => { event.preventDefault(); sendMessage() }}><input value={draft} onChange={event => setDraft(event.target.value)} placeholder="Escribe tu mensaje..." aria-label="Escribe tu mensaje" /><button aria-label="Enviar"><Send size={17} /></button></form>
    </>}
  </section>
}
