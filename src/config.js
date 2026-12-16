// =============================================================
// EDITE AQUI: dados de contato e links (nada sensível vai aqui)
// =============================================================

// Número com DDI + DDD, só dígitos. Ex.: 5571988887777
export const WHATSAPP_NUMERO = '55719XXXXXXXX'

export const WHATSAPP_MENSAGEM =
  'Olá, Fagner! Vi seu site e quero conversar sobre uma automação ou sistema para o meu negócio.'

export const LINKEDIN_URL = 'https://www.linkedin.com/in/SEU-PERFIL'
export const GITHUB_URL = 'https://github.com/fagnersoares'

// Links da Google Play (deixe '' para esconder o botão)
export const PLAY_MENTE_AFIADA = ''
export const PLAY_CAIXAZERO = ''

export const whatsappLink = () =>
  `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(WHATSAPP_MENSAGEM)}`
