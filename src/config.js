// =============================================================
// EDITE AQUI: dados de contato e links (nada sensível vai aqui)
// =============================================================

// Número com DDI + DDD, só dígitos. Ex.: 5571988887777
// Enquanto estiver vazio, os botões de contato levam ao LinkedIn.
export const WHATSAPP_NUMERO = '557192327443'

export const WHATSAPP_MENSAGEM =
  'Olá, Fagner! Vi seu site e quero conversar sobre uma automação ou sistema para o meu negócio.'

export const LINKEDIN_URL = 'https://www.linkedin.com/in/fagnerssantos/'
export const GITHUB_URL = 'https://github.com/fagnersoares'

// Links da Google Play (deixe '' para esconder o botão)
export const PLAY_MENTE_AFIADA = 'https://play.google.com/store/apps/details?id=com.fagnersoares.mente_afiada'
export const PLAY_CAIXAZERO = 'https://play.google.com/store/apps/details?id=com.devsoares.caixazero'

export const temWhatsapp = WHATSAPP_NUMERO !== ''

export const contatoLink = () =>
  temWhatsapp
    ? `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(WHATSAPP_MENSAGEM)}`
    : LINKEDIN_URL
