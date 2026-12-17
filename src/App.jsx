import { useState } from 'react'
import Icon from './components/Icon.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import { servicos, projetos, passos } from './data.js'
import { LINKEDIN_URL, GITHUB_URL, contatoLink, temWhatsapp } from './config.js'

const links = [
  ['#servicos', 'Serviços'],
  ['#projetos', 'Projetos'],
  ['#como-funciona', 'Como funciona'],
  ['#sobre', 'Sobre'],
  ['#contato', 'Contato'],
]

function Header() {
  const [aberto, setAberto] = useState(false)
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#topo" className="logo" aria-label="Início">
          <span className="logo-mark">FS</span>
          <span className="logo-text">Fagner Soares Automação</span>
        </a>
        <button className="menu-btn" aria-label={aberto ? 'Fechar menu' : 'Abrir menu'} aria-expanded={aberto}
          onClick={() => setAberto(!aberto)}>
          <Icon name={aberto ? 'fechar' : 'menu'} />
        </button>
        <nav className={`nav${aberto ? ' nav-open' : ''}`} aria-label="Principal">
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setAberto(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="topo">
      <div className="container hero-inner">
        <p className="eyebrow">Salvador – BA · Atendo todo o Brasil</p>
        <h1>
          Fagner Soares <span className="h1-sep">–</span>{' '}
          <span className="h1-sub">Automação e sistemas para o seu negócio</span>
        </h1>
        <p className="lead">
          Automatizo tarefas repetitivas e crio sistemas simples para o seu negócio atender melhor,
          vender mais e perder menos tempo.
        </p>
        <div className="hero-actions">
          <WhatsAppButton grande />
          <a className="btn btn-ghost" href="#servicos">Ver serviços <Icon name="seta" size={18} /></a>
        </div>
      </div>
    </section>
  )
}

function Servicos() {
  return (
    <section className="section" id="servicos">
      <div className="container">
        <h2>Como posso ajudar</h2>
        <p className="section-lead">Soluções práticas para quem quer parar de fazer tudo na mão.</p>
        <div className="grid-3">
          {servicos.map((s) => (
            <article className="card" key={s.titulo}>
              <div className="card-icon"><Icon name={s.icone} size={26} /></div>
              <h3>{s.titulo}</h3>
              <p className="card-problema">{s.problema}</p>
              <p>{s.solucao}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projetos() {
  return (
    <section className="section section-alt" id="projetos">
      <div className="container">
        <h2>Projetos</h2>
        <p className="section-lead">Alguns trabalhos que desenvolvi do zero.</p>
        <div className="grid-3">
          {projetos.map((p) => (
            <article className="card projeto" key={p.nome}>
              <div className="projeto-img">
                <img src={p.imagem} alt={`Tela do projeto ${p.nome}`} width="600" height="400" loading="lazy" decoding="async" />
              </div>
              <div className="projeto-body">
                <span className="tag">{p.tipo}</span>
                <h3>{p.nome}</h3>
                <p>{p.descricao}</p>
                <ul className="stack" aria-label="Tecnologias">
                  {p.stack.map((t) => <li key={t}>{t}</li>)}
                </ul>
                {p.link && (
                  <a className="link" href={p.link} target="_blank" rel="noopener noreferrer">
                    {p.linkTexto} <Icon name="seta" size={16} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ComoFunciona() {
  return (
    <section className="section" id="como-funciona">
      <div className="container">
        <h2>Como funciona</h2>
        <p className="section-lead">Do primeiro contato ao suporte, sem surpresas.</p>
        <ol className="passos">
          {passos.map((p, i) => (
            <li className="passo" key={p.titulo}>
              <span className="passo-num">{i + 1}</span>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Sobre() {
  return (
    <section className="section section-alt" id="sobre">
      <div className="container sobre">
        <div className="avatar" aria-hidden="true">FS</div>
        <div>
          <h2>Sobre mim</h2>
          <p>
            Sou Fagner Soares, desenvolvedor de sistemas em Salvador – BA, com quase 10 anos de experiência
            criando sistemas web, aplicativos e automações para empresas. Sou formado em Análise e
            Desenvolvimento de Sistemas.
          </p>
          <p>
            Meu foco é resolver problemas reais do dia a dia: menos trabalho manual, informações organizadas
            e clientes atendidos mais rápido.
          </p>
          <ul className="stack stack-lg" aria-label="Principais tecnologias">
            {['PHP', 'CodeIgniter', 'React', 'Flutter', 'N8N', 'MySQL', 'PostgreSQL', 'Oracle', 'Agentes de IA'].map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Contato() {
  return (
    <section className="section contato" id="contato">
      <div className="container contato-inner">
        <h2>Vamos conversar?</h2>
        <p className="section-lead">Me conte o que toma seu tempo hoje. A primeira conversa é sem compromisso.</p>
        <WhatsAppButton grande />
        <div className="social">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" /> LinkedIn</a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer"><Icon name="github" /> GitHub</a>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#servicos">Pular para o conteúdo</a>
      <Header />
      <main>
        <Hero />
        <Servicos />
        <Projetos />
        <ComoFunciona />
        <Sobre />
        <Contato />
      </main>
      <footer className="footer">
        <div className="container">© {new Date().getFullYear()} Fagner Soares Automação · Salvador – BA · <a href="/privacidade/">Privacidade</a> · <a href="/exclusao-de-dados/">Exclusão de dados</a></div>
      </footer>
      {temWhatsapp && (
        <a className="whats-float" href={contatoLink()} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp">
          <Icon name="whatsapp" size={28} />
        </a>
      )}
    </>
  )
}
