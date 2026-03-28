import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Link } from 'react-router-dom'
import {
  List, X, WhatsappLogo, InstagramLogo, Star, ArrowDown,
  Sparkle, Syringe, Drop, Flower, Heart, ShieldCheck,
  MapPin, Clock, Phone, GoogleLogo, FacebookLogo, ArrowRight
} from '@phosphor-icons/react'

const procedimentos = [
  { icon: Syringe, title: 'Toxina Botulínica', desc: 'Minimize rugas e linhas de expressão com resultado natural e rejuvenescedor.' },
  { icon: Drop, title: 'Preenchimento Malar', desc: 'Defina e realce as maçãs do rosto com contorno facial mais marcado e volumoso.' },
  { icon: Sparkle, title: 'Jato de Plasma', desc: 'Revitalize a pele com tecnologia de plasma para efeito lifting, melhorando firmeza e uniformidade.' },
  { icon: Heart, title: 'Bioestimulador de Colágeno', desc: 'Estimule a produção natural de colágeno, melhorando elasticidade e firmeza da pele.' },
  { icon: Flower, title: 'Harmonização Facial', desc: 'Equilíbrio e proporção facial personalizada, respeitando a beleza natural de cada rosto.' },
  { icon: ShieldCheck, title: 'Harmonização Glútea', desc: 'Melhore o contorno glúteo com proporção e harmonia, resultando em aparência natural.' },
]

const reviews = [
  { name: 'Carolina M.', text: 'A Dra. Gabrielle é incrível! Resultado super natural, exatamente o que eu queria. Atendimento impecável.', stars: 5 },
  { name: 'Fernanda S.', text: 'Profissional excepcional. Me senti segura e acolhida durante todo o procedimento. Recomendo demais!', stars: 5 },
  { name: 'Juliana P.', text: 'Ambiente lindo e a doutora é extremamente cuidadosa. O resultado do preenchimento ficou perfeito.', stars: 5 },
  { name: 'Patricia R.', text: 'Melhor clínica de estética que já fui. A Dra. Gabrielle tem um olhar artístico que faz toda a diferença.', stars: 5 },
]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])
  const links = ['Procedimentos', 'Sobre', 'Resultados', 'Contato']
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      padding: scrolled ? '12px 0' : '20px 0',
      background: scrolled ? 'rgba(253,248,245,0.95)' : 'rgba(253,248,245,0.6)',
      backdropFilter: 'blur(20px)', transition: 'all 0.4s',
      borderBottom: scrolled ? '1px solid rgba(212,166,154,0.15)' : 'none'
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a href="#" style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: '#2D2D2D', fontWeight: 500 }}>
          GK <span style={{ color: '#D4A69A', fontStyle: 'italic', fontWeight: 400 }}>Estética</span>
        </a>
        <div className="nav-desktop" style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{ fontSize: 13, letterSpacing: 1, color: '#7A7A7A', fontWeight: 400, transition: 'color 0.3s' }}
              onMouseEnter={e => e.target.style.color = '#D4A69A'}
              onMouseLeave={e => e.target.style.color = '#7A7A7A'}
            >{l}</a>
          ))}
          <a href="https://wa.me/5548999999999?text=Olá!%20Gostaria%20de%20agendar%20uma%20avaliação%20na%20GK%20Estética." style={{
            padding: '10px 28px', background: '#D4A69A', color: '#fff', fontSize: 12, letterSpacing: 1, fontWeight: 500, borderRadius: 30, transition: 'all 0.3s'
          }}
          onMouseEnter={e => e.target.style.background = '#C49488'}
          onMouseLeave={e => e.target.style.background = '#D4A69A'}
          >Agendar Avaliação</a>
        </div>
        <button className="mobile-btn" onClick={() => setOpen(!open)} style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer' }}>
          {open ? <X size={24} /> : <List size={24} />}
        </button>
      </div>
      {open && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(253,248,245,0.98)', zIndex: 999, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28 }}>
          <button onClick={() => setOpen(false)} style={{ position: 'absolute', top: 20, right: 20, background: 'none', border: 'none', cursor: 'pointer' }}><X size={28} /></button>
          {links.map(l => <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: '#2D2D2D' }}>{l}</a>)}
          <a href="https://wa.me/5548999999999?text=Olá!%20Gostaria%20de%20agendar%20uma%20avaliação." style={{ marginTop: 16, padding: '14px 40px', background: '#D4A69A', color: '#fff', borderRadius: 30, fontSize: 14 }}>Agendar</a>
        </div>
      )}
      <style>{`@media(max-width:768px){.nav-desktop{display:none!important}.mobile-btn{display:block!important}}`}</style>
    </nav>
  )
}

function Section({ children, id, bg = '#FDF8F5', ...props }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  return (
    <motion.section ref={ref} id={id} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}
      style={{ padding: 'clamp(80px, 10vw, 140px) 40px', background: bg, ...props.style }}>
      {children}
    </motion.section>
  )
}

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* HERO — Estética premium, sofisticada */}
      <section style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
        background: 'linear-gradient(165deg, #FDF8F5 0%, #F5E6E0 30%, #EDD5CC 60%, #E8C9BF 100%)',
        padding: '140px 40px 80px', textAlign: 'center', position: 'relative', overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', top: '10%', right: '10%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,166,154,0.15) 0%, transparent 70%)' }} />
        <div style={{ position: 'absolute', bottom: '20%', left: '5%', width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,166,154,0.1) 0%, transparent 70%)' }} />

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          style={{ fontSize: 12, letterSpacing: 4, textTransform: 'uppercase', color: '#B8877B', marginBottom: 28, fontWeight: 500 }}>
          Dra. Gabrielle Kwitko — Estética Avançada
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.9 }}
          style={{ fontSize: 'clamp(2.8rem, 7vw, 5.5rem)', fontWeight: 400, color: '#2D2D2D', lineHeight: 1.05, maxWidth: 800, letterSpacing: '-0.02em' }}>
          Realce a sua<br /><span style={{ color: '#D4A69A', fontStyle: 'italic' }}>beleza natural</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
          style={{ fontSize: 'clamp(1rem, 1.3vw, 1.15rem)', color: '#8A7A73', maxWidth: 480, lineHeight: 1.8, marginTop: 28, fontWeight: 300 }}>
          Harmonização facial, toxina botulínica, bioestimuladores e procedimentos estéticos avançados com resultados que respeitam a sua identidade.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}
          style={{ display: 'flex', gap: 16, marginTop: 44, flexWrap: 'wrap', justifyContent: 'center' }}>
          <a href="https://wa.me/5548999999999?text=Olá!%20Gostaria%20de%20agendar%20uma%20avaliação%20na%20GK%20Estética." style={{
            padding: '16px 40px', background: '#D4A69A', color: '#fff', borderRadius: 30, fontSize: 13, fontWeight: 500, letterSpacing: 1,
            display: 'inline-flex', alignItems: 'center', gap: 10, transition: 'all 0.3s',
          }}
          onMouseEnter={e => e.target.style.background = '#C49488'}
          onMouseLeave={e => e.target.style.background = '#D4A69A'}
          ><WhatsappLogo size={18} weight="fill" /> Agendar Avaliação</a>
          <a href="#procedimentos" style={{
            padding: '16px 40px', border: '1px solid #D4A69A', color: '#D4A69A', borderRadius: 30, fontSize: 13, fontWeight: 400, letterSpacing: 1
          }}>Ver Procedimentos</a>
        </motion.div>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2.5 }} style={{ position: 'absolute', bottom: 36 }}>
          <ArrowDown size={18} color="#D4A69A" weight="light" />
        </motion.div>
      </section>

      {/* PROCEDIMENTOS */}
      <Section id="procedimentos" bg="#fff">
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <p style={{ fontSize: 12, letterSpacing: 4, textTransform: 'uppercase', color: '#D4A69A', marginBottom: 14, fontWeight: 500 }}>Procedimentos</p>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#2D2D2D', marginBottom: 60, maxWidth: 500 }}>
            Tecnologia e <span style={{ fontStyle: 'italic', color: '#D4A69A' }}>sensibilidade</span>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            {procedimentos.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                style={{
                  padding: 32, background: '#FDF8F5', borderRadius: 16, transition: 'all 0.3s', cursor: 'default',
                  border: '1px solid transparent'
                }}
                onMouseEnter={e => { e.currentTarget.style.border = '1px solid rgba(212,166,154,0.3)'; e.currentTarget.style.transform = 'translateY(-4px)' }}
                onMouseLeave={e => { e.currentTarget.style.border = '1px solid transparent'; e.currentTarget.style.transform = 'translateY(0)' }}
              >
                <p.icon size={32} weight="duotone" color="#D4A69A" style={{ marginBottom: 16 }} />
                <h3 style={{ fontSize: 20, color: '#2D2D2D', marginBottom: 10, fontWeight: 500 }}>{p.title}</h3>
                <p style={{ fontSize: 14, color: '#8A7A73', lineHeight: 1.7 }}>{p.desc}</p>
              </motion.div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <a href="https://wa.me/5548999999999?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20os%20procedimentos." style={{
              display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, color: '#D4A69A', fontWeight: 500, borderBottom: '1px solid #D4A69A', paddingBottom: 2
            }}>Agende sua avaliação <ArrowRight size={16} /></a>
          </div>
        </div>
      </Section>

      {/* SOBRE */}
      <Section id="sobre" bg="#FDF8F5">
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: 12, letterSpacing: 4, textTransform: 'uppercase', color: '#D4A69A', marginBottom: 14, fontWeight: 500 }}>Sobre</p>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#2D2D2D', marginBottom: 32 }}>
            Dra. Gabrielle <span style={{ fontStyle: 'italic', color: '#D4A69A' }}>Kwitko</span>
          </h2>
          <div style={{ width: 100, height: 100, borderRadius: '50%', background: 'linear-gradient(135deg, #D4A69A, #E8C9BF)', margin: '0 auto 32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Sparkle size={36} weight="duotone" color="#fff" />
          </div>
          <p style={{ fontSize: 'clamp(1rem, 1.3vw, 1.15rem)', color: '#5A5A5A', lineHeight: 1.9, maxWidth: 650, margin: '0 auto' }}>
            Especialista em estética avançada com foco em harmonização facial e procedimentos minimamente invasivos.
            Na GK Estética, cada atendimento é personalizado — porque beleza é sobre realçar o que torna você, <em>você</em>.
            Com técnicas de ponta e olhar artístico, a Dra. Gabrielle busca resultados que respeitam a individualidade
            e promovem autoconfiança genuína.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 48, marginTop: 48, flexWrap: 'wrap' }}>
            {[{ num: '180+', label: 'Avaliações' }, { num: '4.8', label: 'Estrelas' }, { num: '6+', label: 'Procedimentos' }].map((s, i) => (
              <div key={i}>
                <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, color: '#D4A69A' }}>{s.num}</p>
                <p style={{ fontSize: 12, color: '#8A7A73', letterSpacing: 2, textTransform: 'uppercase', marginTop: 4 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* DEPOIMENTOS */}
      <Section id="resultados" bg="#fff">
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(212,166,154,0.1)', padding: '8px 20px', borderRadius: 30, marginBottom: 16 }}>
              <GoogleLogo size={16} weight="bold" color="#D4A69A" />
              <span style={{ fontSize: 13, color: '#B8877B', fontWeight: 500 }}>4.8 estrelas · 180 avaliações</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#2D2D2D' }}>
              Quem confia, <span style={{ fontStyle: 'italic', color: '#D4A69A' }}>recomenda</span>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: 20 }}>
            {reviews.map((r, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                style={{ padding: 32, background: '#FDF8F5', borderRadius: 16 }}>
                <div style={{ display: 'flex', gap: 2, marginBottom: 14 }}>
                  {[...Array(r.stars)].map((_, j) => <Star key={j} size={14} weight="fill" color="#D4A69A" />)}
                </div>
                <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, color: '#2D2D2D', lineHeight: 1.7, fontStyle: 'italic', marginBottom: 16 }}>"{r.text}"</p>
                <p style={{ fontSize: 12, color: '#8A7A73', fontWeight: 500, letterSpacing: 1 }}>{r.name}</p>
              </motion.div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <a href="https://wa.me/5548999999999?text=Olá!%20Vi%20as%20avaliações%20e%20gostaria%20de%20agendar%20uma%20avaliação." style={{ fontSize: 14, color: '#D4A69A', fontWeight: 500, borderBottom: '1px solid #D4A69A', paddingBottom: 2 }}>
              Quero o mesmo resultado →
            </a>
          </div>
        </div>
      </Section>

      {/* CONTATO */}
      <Section id="contato" bg="linear-gradient(165deg, #2D2D2D 0%, #3D2F2A 100%)">
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: 12, letterSpacing: 4, textTransform: 'uppercase', color: '#D4A69A', marginBottom: 14, fontWeight: 500 }}>Contato</p>
          <h2 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', color: '#FDF8F5', marginBottom: 16 }}>
            Agende sua <span style={{ fontStyle: 'italic', color: '#D4A69A' }}>avaliação</span>
          </h2>
          <p style={{ fontSize: 16, color: 'rgba(253,248,245,0.5)', marginBottom: 48, maxWidth: 450, margin: '0 auto 48px' }}>
            Converse com a Dra. Gabrielle e descubra o melhor plano de tratamento para você.
          </p>
          <a href="https://wa.me/5548999999999?text=Olá!%20Gostaria%20de%20agendar%20uma%20avaliação%20gratuita." style={{
            display: 'inline-flex', alignItems: 'center', gap: 12, padding: '18px 48px',
            background: '#D4A69A', color: '#fff', borderRadius: 30, fontSize: 15, fontWeight: 500, transition: 'all 0.3s'
          }}
          onMouseEnter={e => e.target.style.background = '#C49488'}
          onMouseLeave={e => e.target.style.background = '#D4A69A'}
          ><WhatsappLogo size={22} weight="fill" /> Agendar Avaliação Gratuita</a>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 32, marginTop: 64, paddingTop: 40, borderTop: '1px solid rgba(253,248,245,0.08)' }}>
            <div><MapPin size={20} weight="light" color="#D4A69A" style={{ marginBottom: 8 }} /><p style={{ fontSize: 14, color: '#FDF8F5' }}>Florianópolis/SC</p><p style={{ fontSize: 13, color: 'rgba(253,248,245,0.4)' }}>Trindade</p></div>
            <div><Clock size={20} weight="light" color="#D4A69A" style={{ marginBottom: 8 }} /><p style={{ fontSize: 14, color: '#FDF8F5' }}>Seg — Sex</p><p style={{ fontSize: 13, color: 'rgba(253,248,245,0.4)' }}>Com agendamento</p></div>
            <div><InstagramLogo size={20} weight="light" color="#D4A69A" style={{ marginBottom: 8 }} /><p style={{ fontSize: 14, color: '#FDF8F5' }}>Instagram</p><p style={{ fontSize: 13, color: 'rgba(253,248,245,0.4)' }}>gkestetica.com</p></div>
          </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer style={{ padding: '32px 40px', background: '#2D2D2D', borderTop: '1px solid rgba(253,248,245,0.05)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, color: '#FDF8F5' }}>GK <span style={{ color: '#D4A69A', fontStyle: 'italic' }}>Estética</span></p>
          <div style={{ display: 'flex', gap: 16 }}>
            <a href="https://wa.me/5548999999999" target="_blank" rel="noopener"><WhatsappLogo size={18} color="rgba(253,248,245,0.4)" /></a>
            <a href="https://instagram.com/" target="_blank" rel="noopener"><InstagramLogo size={18} color="rgba(253,248,245,0.4)" /></a>
          </div>
          <Link to="/manual-da-marca" style={{ fontSize: 11, color: '#D4A69A', letterSpacing: 2, textTransform: 'uppercase' }}>Manual da Marca</Link>
        </div>
        <p style={{ maxWidth: 1200, margin: '16px auto 0', fontSize: 11, color: 'rgba(253,248,245,0.2)', textAlign: 'center' }}>GK Estética — Dra. Gabrielle Kwitko — Florianópolis/SC</p>
      </footer>

      {/* WhatsApp Float */}
      <motion.a href="https://wa.me/5548999999999?text=Olá!%20Gostaria%20de%20agendar%20uma%20avaliação." target="_blank" rel="noopener"
        animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 3 }}
        style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 1000, width: 56, height: 56, borderRadius: '50%', background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 20px rgba(37,211,102,0.35)' }}>
        <WhatsappLogo size={28} weight="fill" color="#fff" />
      </motion.a>
    </>
  )
}
