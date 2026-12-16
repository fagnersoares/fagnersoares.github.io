import Icon from './Icon.jsx'
import { contatoLink, temWhatsapp } from '../config.js'

export default function WhatsAppButton({ grande = false }) {
  const texto = temWhatsapp ? 'Falar no WhatsApp' : 'Falar comigo no LinkedIn'
  return (
    <a className={`btn ${temWhatsapp ? 'btn-whats' : 'btn-linkedin'}${grande ? ' btn-lg' : ''}`}
      href={contatoLink()} target="_blank" rel="noopener noreferrer">
      <Icon name={temWhatsapp ? 'whatsapp' : 'linkedin'} size={grande ? 22 : 20} />
      {texto}
    </a>
  )
}
