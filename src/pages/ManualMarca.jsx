import { Link } from 'react-router-dom'
import { ArrowLeft } from '@phosphor-icons/react'

const colors = [
  { name: 'Rose Blush', hex: '#D4A69A' },
  { name: 'Nude Suave', hex: '#E8C9BF' },
  { name: 'Ébano Elegante', hex: '#2D2D2D' },
  { name: 'Marfim Quente', hex: '#FDF8F5' },
  { name: 'Taupe', hex: '#8A7A73' },
]

export default function ManualMarca() {
  return (
    <div style={{ fontFamily: "'Outfit', sans-serif" }}>
      <Link to="/" style={{
        position: 'fixed', top: 24, left: 24, zIndex: 100, display: 'inline-flex', alignItems: 'center', gap: 8,
        color: '#D4A69A', fontSize: 14, fontWeight: 500, background: 'rgba(45,45,45,0.8)', padding: '10px 20px', borderRadius: 30, backdropFilter: 'blur(10px)'
      }}><ArrowLeft size={16} /> Voltar</Link>

      {/* Capa */}
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: 'linear-gradient(165deg, #FDF8F5, #E8C9BF)', padding: 60, textAlign: 'center' }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: '#2D2D2D', marginBottom: 12 }}>GK <span style={{ color: '#D4A69A', fontStyle: 'italic' }}>Estética</span></h2>
        <p style={{ fontSize: 14, letterSpacing: 4, color: '#8A7A73', textTransform: 'uppercase' }}>Manual da Marca</p>
      </section>

      {/* Sobre */}
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: '#FDF8F5', padding: 60, textAlign: 'center' }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#2D2D2D', marginBottom: 32 }}>Sobre a Marca</h2>
        <p style={{ maxWidth: 600, fontSize: 16, color: '#5A5A5A', lineHeight: 1.9 }}>
          GK Estética é a expressão da excelência em estética avançada. Sob a direção da Dra. Gabrielle Kwitko, a marca representa cuidado personalizado, técnica refinada e resultados que celebram a beleza individual de cada paciente.
        </p>
      </section>

      {/* Cores */}
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: '#fff', padding: 60, textAlign: 'center' }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#2D2D2D', marginBottom: 48 }}>Paleta de Cores</h2>
        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', justifyContent: 'center' }}>
          {colors.map(c => (
            <div key={c.hex}>
              <div style={{ width: 100, height: 100, borderRadius: '50%', background: c.hex, margin: '0 auto 12px', border: c.hex === '#FDF8F5' ? '1px solid #e0e0e0' : 'none', boxShadow: '0 4px 16px rgba(0,0,0,0.08)' }} />
              <p style={{ fontSize: 13, fontWeight: 600, color: '#2D2D2D' }}>{c.name}</p>
              <p style={{ fontSize: 11, color: '#8A7A73' }}>{c.hex}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tipografia */}
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: '#2D2D2D', padding: 60, textAlign: 'center' }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: '#D4A69A', marginBottom: 48 }}>Tipografia</h2>
        <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, color: '#FDF8F5', marginBottom: 8 }}>Playfair Display</p>
        <p style={{ fontSize: 12, color: 'rgba(253,248,245,0.4)', letterSpacing: 3, marginBottom: 40 }}>TÍTULOS E DESTAQUES</p>
        <p style={{ fontSize: 24, color: '#FDF8F5', fontWeight: 300, marginBottom: 8 }}>Outfit</p>
        <p style={{ fontSize: 12, color: 'rgba(253,248,245,0.4)', letterSpacing: 3 }}>CORPO DE TEXTO</p>
      </section>

      {/* Tom de Voz */}
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: '#FDF8F5', padding: 60, textAlign: 'center' }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#2D2D2D', marginBottom: 32 }}>Tom de Voz</h2>
        <p style={{ maxWidth: 600, fontSize: 16, color: '#5A5A5A', lineHeight: 1.9 }}>
          Sofisticado, acolhedor e confiante. A comunicação da GK Estética transmite expertise sem frieza. Usamos "beleza natural", "resultado personalizado", "cuidado exclusivo". Evitamos termos genéricos e promessas exageradas.
        </p>
      </section>

      {/* Contato */}
      <section style={{ minHeight: '50vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: '#2D2D2D', padding: 60, textAlign: 'center' }}>
        <p style={{ fontSize: 14, color: 'rgba(253,248,245,0.5)', lineHeight: 2 }}>GK Estética — Dra. Gabrielle Kwitko<br />Florianópolis/SC<br />gkestetica.com</p>
        <p style={{ fontSize: 11, color: 'rgba(253,248,245,0.2)', marginTop: 32 }}>Apresentação gerada por Vendedor de Site</p>
      </section>
    </div>
  )
}
