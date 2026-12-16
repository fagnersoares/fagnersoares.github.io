import Icon from './Icon.jsx'
import { whatsappLink } from '../config.js'

export default function WhatsAppButton({ texto = 'Falar no WhatsApp', grande = false }) {
  return (
    <a className={`btn btn-whats${grande ? ' btn-lg' : ''}`} href={whatsappLink()} target="_blank" rel="noopener noreferrer">
      <Icon name="whatsapp" size={grande ? 22 : 20} />
      {texto}
    </a>
  )
}
