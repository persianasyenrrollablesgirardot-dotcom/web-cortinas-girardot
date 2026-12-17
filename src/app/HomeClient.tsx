'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useRef, useEffect, useState } from 'react'
import { motion, useInView, useMotionValue, useSpring, useTransform, AnimatePresence, type Variants } from 'framer-motion'
import { ArrowRight, ChevronRight, Shield, Zap, Award, MapPin, Smartphone, Sun, Clock, Mic, Wifi } from 'lucide-react'
import type { ImagesConfig } from '@/lib/getImagesConfig'

/* ─── HELPERS DE ANIMACIÓN ──────────────────────── */

const easeOut = [0.25, 0.46, 0.45, 0.94] as const

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  show:   { opacity: 1, y: 0,  transition: { duration: 0.65, ease: easeOut } },
}
const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  show:   { opacity: 1, x: 0,  transition: { duration: 0.65, ease: easeOut } },
}
const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  show:   { opacity: 1, x: 0,  transition: { duration: 0.65, ease: easeOut } },
}
const staggerContainer = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.1 } },
}

function Reveal({ children, variant = fadeUp, delay = 0, style, className }: {
  children: React.ReactNode
  variant?: Variants
  delay?: number
  style?: React.CSSProperties
  className?: string
}) {
  return (
    <motion.div
      variants={variant}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      transition={{ delay }}
      style={style}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function Counter({ to, prefix = '', suffix = '' }: { to: number; prefix?: string; suffix?: string }) {
  const ref   = useRef(null)
  const inView = useInView(ref, { once: true })
  const mv    = useMotionValue(0)
  const spring = useSpring(mv, { stiffness: 60, damping: 20 })
  const display = useTransform(spring, (v) => `${prefix}${Math.round(v)}${suffix}`)

  useEffect(() => { if (inView) mv.set(to) }, [inView, mv, to])

  return <motion.span ref={ref}>{display}</motion.span>
}

/* ─── DATA ESTÁTICA ─────────────────────────────── */
const stats = [
  { prefix: '',  to: 3,   suffix: ' años',   label: 'Garantía en tela Screen Solar' },
  { prefix: '+', to: 500, suffix: '',         label: 'Instalaciones exitosas' },
  { prefix: '',  to: 14,  suffix: ' líneas',  label: 'Catálogo 2026' },
  { prefix: '',  to: 4,   suffix: '',         label: 'Municipios de cobertura' },
]

const smart = [
  { Icon: Smartphone, label: 'App móvil',      desc: 'Controla desde cualquier lugar' },
  { Icon: Mic,        label: 'Control por voz', desc: 'Alexa y Google' },
  { Icon: Sun,        label: 'Sensor de luz',   desc: 'Apertura automática según el sol' },
  { Icon: Clock,      label: 'Temporizadores',  desc: 'Programación horaria personalizada' },
]

const certs = [
  { name: 'OEKO-TEX 100',   desc: 'Sin químicos tóxicos',       logo: '/certs/oeko-tex.svg',      bg: '#FFFFFF' },
  { name: 'GREENGUARD Gold', desc: 'Control de VOC certificado', logo: '/certs/greenguard.png',    bg: '#FFFFFF' },
  { name: 'REACH NPS',      desc: 'Sin sustancias peligrosas',  logo: '/certs/reach.svg',         bg: '#003399' },
  { name: 'NFPA 701',       desc: 'Resistente al fuego',        logo: '/certs/nfpa.svg',          bg: '#CC0000' },
  { name: 'Lead-Free',      desc: 'Sin plomo certificado',      logo: '/certs/leadfree.svg',      bg: '#1A7A4A' },
  { name: 'BSCI / amfori',  desc: 'Producción ética auditada',  logo: '/certs/bsci.svg',          bg: '#FFFFFF' },
  { name: 'SGS Grado 8',    desc: 'Máx. solidez del color',     logo: '/certs/sgs-grade8.svg',    bg: '#FFFFFF' },
]

const pilares = [
  { Icon: Shield, t: 'Garantía por escrito',    d: 'Tela Screen Solar 3 años; perfilería, motores e instalación 1 año.' },
  { Icon: Award,  t: 'Certificaciones premium',  d: 'Materiales libres de tóxicos, ignífugos y anti-bacterias.' },
  { Icon: Zap,    t: 'Motorización inteligente', d: 'Compatible con todos los ecosistemas smart del hogar.' },
  { Icon: MapPin, t: 'Cobertura regional',       d: 'Girardot · Melgar · Ricaurte · Flandes · Bogotá.' },
]

/* ─── PÁGINA ─────────────────────────────────── */
export default function HomeClient({ cfg }: { cfg: ImagesConfig }) {
  const p = cfg.productos_portada

  const productos = [
    { title: 'Enrollables',    sub: 'Blackout · Screen · Panel Japonés · Premium', desc: 'Control total de luz y privacidad. Estándar y Premium con cabezal metálico. Telas certificadas OEKO-TEX y GREENGUARD Gold.', href: '/productos/enrollables',   tag: 'Garantía por escrito', img: p['enrollables']    || '/galeria/blackout/IMG-20170802-WA0185.jpg' },
    { title: 'Sheer Elegance', sub: 'Triple acción · Franjas opacas + traslúcida', desc: 'Sistema doble función: franjas opacas y malla traslúcida. Cerrado, semi abierto o totalmente abierto.',                      href: '/productos/sheer-elegance', tag: 'Premium',          img: p['sheer-elegance'] || '/galeria/sheer/IMG-20170802-WA0001.jpg' },
    { title: 'Verticales',     sub: 'Lamas 9 cm · Riel aluminio · Hasta 6.0 m',   desc: 'Lengüetas traslapadas en riel de aluminio. Hasta 6.0 m de ancho y 3.20 m de alto. Irregular combinada disponible.',           href: '/productos/verticales',    tag: 'Hasta 6.0 m',     img: p['verticales']     || '/galeria/verticales/IMG20260117095207.jpg' },
    { title: 'Motorización',   sub: 'Wi-Fi · App · Alexa · Google',         desc: 'Motores silenciosos con Wi-Fi integrado. Compatible con todos los sistemas del catálogo. Sin hub adicional.',                 href: '/productos/motorizacion',  tag: 'Smart Home',      img: p['motorizacion']   || '/safra/enrollables/sunpro-y101.jpg', featured: true },
  ]

  const otrosProductos = [
    { title: 'Hanas',          sub: 'Curvas en S',              href: '/productos/hanas',       tag: 'Fantasía · Royal',   img: p['hanas']          || '/safra/hanas/hanas-royal.png' },
    { title: 'Vintage',        sub: 'Lamas plegables',          href: '/productos/vintage',     tag: 'Hasta 5.85 m',       img: p['vintage']        || '/safra/vintage/vintage-inspiracion.png' },
    { title: 'Romana',         sub: 'Top Down · Premium',       href: '/productos/romana',      tag: 'Módulos plegables',  img: p['romana']         || '/safra/romana/romana-vittoria.jpg' },
    { title: 'Panel & Dúo',   sub: 'Puertas corredizas',       href: '/productos/panel',       tag: 'Espacios amplios',   img: p['panel']          || '/galeria/panel/IMG-20170802-WA0033.jpg' },
    { title: 'Cortina',        sub: 'Colección 2026',           href: '/productos/cortina',     tag: 'Nuevo',              img: p['cortina']        || '/safra/hero-coleccion.jpg' },
    { title: 'Películas UV',   sub: 'Para vidrios',             href: '/productos/peliculas',   tag: 'Solar · Seguridad',  img: p['peliculas']      || null },
    { title: 'Papel Colgadura',sub: 'Safra Living',             href: '/productos/papel',       tag: 'Decoración',         img: p['papel']          || null },
    { title: 'Lienzo',         sub: 'Arte digital',             href: '/productos/lienzo',      tag: '4 formatos',         img: p['lienzo']         || '/safra/lienzo/lienzo-trigo.jpg' },
    { title: 'Pérgolas',       sub: 'Lona AcrySun · Exterior',  href: '/productos/pergolas',    tag: 'Exteriores',         img: p['pergolas']       || '/safra/pergolas/pergola-palomino.jpg' },
    { title: 'Muebles de exterior', sub: 'Mimbre · ratán · asoleadoras', href: '/exteriores/mobiliario', tag: 'Línea nueva',   img: p['mobiliario']     || '/mobiliario-exterior/ratan-sintetico.jpg' },
    { title: 'Estampados',     sub: '+400 diseños · 7 temas',   href: '/productos/estampados',  tag: 'Personalizado',      img: p['estampados']     || '/safra/estampados/estampado-flower.jpg' },
  ]

  const heroSrc = cfg.hero_banner || '/hero_banner.png'

  return (
    <>
      {/* ══════════ HERO FUTURISTA (SMART HOME APP LAYOUT) ══════════ */}
      <section className="hero-section-bright" style={{ position: 'relative', overflow: 'visible', minHeight: '100vh', display: 'flex', alignItems: 'center', background: '#FFFFFF', color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>
        
        {/* Decorative Grid Background */}
        <div className="grid-bg" style={{ position: 'absolute', inset: 0, opacity: 0.6, pointerEvents: 'none', zIndex: 0 }} />

        <div className="container-site" style={{ position: 'relative', zIndex: 2, paddingTop: '140px', paddingBottom: '80px' }}>
          
          <div className="grid-cols-2-lg" style={{ alignItems: 'center' }}>

            {/* LADO IZQUIERDO: Textos y Controles */}
            <motion.div variants={staggerContainer} initial="hidden" animate="show" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              
              <motion.div variants={fadeUp}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '8px 16px', background: '#FFFFFF', borderRadius: '100px', border: '1px solid var(--border)', boxShadow: '0 4px 14px rgba(0,0,0,0.03)' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 10px #22c55e' }} className="animate-pulse-soft" />
                  <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-2)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    Sistema Inteligente Activo
                  </span>
                </div>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                style={{ fontSize: 'clamp(42px, 5.5vw, 76px)', fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.03em', color: '#111827' }}
              >
                Control total <br />
                <span className="text-gold-gradient">desde tu celular</span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                style={{ fontSize: 'clamp(17px, 1.5vw, 19px)', lineHeight: 1.65, color: 'var(--text-2)', maxWidth: '520px', fontWeight: 400 }}
              >
                La próxima generación en persianas y cortinas motorizadas para Girardot y la región. Domótica integrada, estética premium y garantía por escrito.
              </motion.p>

              <motion.div variants={fadeUp} style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
                <Link href="/cotizar" className="btn-primary" style={{ padding: '16px 32px', fontSize: '16px', borderRadius: '16px', boxShadow: '0 10px 25px rgba(184,145,42,0.3)' }}>
                  Configurar tu espacio <ArrowRight size={16} />
                </Link>
                <Link href="/productos" className="btn-secondary" style={{ padding: '16px 32px', fontSize: '16px', borderRadius: '16px', background: '#FFFFFF', borderColor: 'var(--border)', color: 'var(--text)' }}>
                  Explorar tecnología
                </Link>
              </motion.div>

              {/* Stats as tech indicators */}
              <motion.div variants={fadeUp} style={{ display: 'flex', gap: 'clamp(20px, 3vw, 40px)', marginTop: '20px', paddingTop: '32px', borderTop: '1px solid var(--border)' }}>
                {stats.slice(0, 3).map(({ prefix, to, suffix, label }, i) => (
                  <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div style={{ color: 'var(--text)', fontSize: '28px', lineHeight: 1, fontWeight: 800, display: 'flex', alignItems: 'baseline' }}>
                      <Counter to={to} prefix={prefix} />
                      <span style={{ fontSize: '16px', color: 'var(--gold)', marginLeft: '4px' }}>{suffix}</span>
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--text-3)', fontWeight: 500 }}>{label}</div>
                  </div>
                ))}
              </motion.div>

            </motion.div>

            {/* LADO DERECHO: Contenedor UI Arquitectónico */}
            <motion.div
              initial={{ opacity: 0, x: 40, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: easeOut, delay: 0.2 }}
              style={{ position: 'relative', width: '100%', aspectRatio: '4/5', maxHeight: '720px', margin: '0 auto', display: 'block' }}
            >
              {/* Contenedor principal de la imagen simulando un dispositivo tecnológico */}
              <div style={{ position: 'absolute', inset: 0, borderRadius: '40px', overflow: 'hidden', boxShadow: '0 40px 80px rgba(0,0,0,0.1)', border: '8px solid #FFFFFF', background: '#e5e5e5' }}>
                <Image src={heroSrc} alt="Motorized Blinds" fill priority sizes="(max-width: 1024px) 100vw, 50vw" style={{ objectFit: 'cover' }} />
                {/* Degradado inferior sutil */}
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%', background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)' }} />
              </div>

              {/* Widget Flotante 1: Motorización (oculto en móviles muy pequeños para no romper layout) */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                style={{ position: 'absolute', top: '10%', left: '-5%', background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', padding: '16px 20px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.12)', border: '1px solid rgba(255,255,255,1)' }}
                className="hide-sm"
              >
                <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Wifi size={20} color="#FFFFFF" />
                </div>
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--text-3)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Conectividad</div>
                  <div style={{ fontSize: '15px', color: 'var(--text)', fontWeight: 800 }}>En línea & Sincronizado</div>
                </div>
              </motion.div>

              {/* Widget Flotante 2: Sensor Solar */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
                style={{ position: 'absolute', bottom: '25%', right: '-5%', background: 'rgba(20,20,20,0.9)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', padding: '16px 20px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)' }}
                className="hide-sm"
              >
                <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Sun size={20} color="#FFFFFF" />
                </div>
                <div>
                  <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Sensor de luz</div>
                  <div style={{ fontSize: '15px', color: '#FFFFFF', fontWeight: 800 }}>Ajuste automático</div>
                </div>
              </motion.div>

              {/* Slider UI inferior */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                style={{ position: 'absolute', bottom: '-20px', left: '10%', right: '10%', background: '#FFFFFF', padding: '24px', borderRadius: '24px', boxShadow: '0 30px 60px rgba(0,0,0,0.1)', border: '1px solid var(--border)' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text)' }}>Nivel de apertura</span>
                  <span style={{ fontSize: '14px', fontWeight: 800, color: 'var(--gold)' }}>65%</span>
                </div>
                <div style={{ height: '6px', background: 'var(--surface2)', borderRadius: '3px', position: 'relative', overflow: 'hidden' }}>
                  <motion.div
                    initial={{ width: '0%' }}
                    animate={{ width: '65%' }}
                    transition={{ duration: 1.5, delay: 1.5, ease: "easeOut" }}
                    style={{ position: 'absolute', left: 0, top: 0, bottom: 0, background: 'var(--gold)', borderRadius: '3px' }}
                  />
                </div>
              </motion.div>

            </motion.div>

          </div>
        </div>
      </section>

      {/* ══════════ PILARES ══════════ */}
      <section style={{ borderTop: '1px solid var(--border)', background: 'var(--surface)', padding: '0' }}>
        <motion.div
          className="container-site grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          {pilares.map(({ Icon, t, d }, i) => (
            <motion.div
              key={t}
              variants={fadeUp}
              whileHover={{ backgroundColor: 'rgba(184,145,42,0.04)', transition: { duration: 0.2 } }}
              className="pilar-block"
              style={{ padding: '32px 28px', borderRight: i < 3 ? '1px solid var(--border)' : 'none', display: 'flex', flexDirection: 'column', gap: '10px', cursor: 'default' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <motion.div whileHover={{ rotate: 15, scale: 1.2 }} transition={{ type: 'spring', stiffness: 300 }}>
                  <Icon size={18} color="var(--gold)" />
                </motion.div>
                <span style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text)' }}>{t}</span>
              </div>
              <p style={{ fontSize: '14px', color: 'var(--text-3)', lineHeight: 1.6 }}>{d}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ══════════ PRODUCTOS ══════════ */}
      <section className="section" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="container-site">

          <Reveal style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '36px', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <p style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '8px' }}>Catálogo 2026</p>
              <h2 style={{ fontSize: 'clamp(24px, 3.5vw, 38px)', fontWeight: 300, lineHeight: 1.1 }}>
                Sistemas de <span className="text-gold-gradient">control solar</span>
              </h2>
            </div>
            <Link href="/productos" className="btn-secondary" style={{ padding: '9px 18px', fontSize: '15px' }}>
              Ver catálogo completo <ArrowRight size={13} />
            </Link>
          </Reveal>

          <motion.div
            className="grid-cols-2"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
          >
            {productos.map((p) => (
              <motion.div key={p.href} variants={fadeUp}>
                <motion.div
                  whileHover={{ y: -6, boxShadow: '0 20px 60px rgba(0,0,0,0.12)' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  style={{ borderRadius: '20px', overflow: 'hidden', height: '100%' }}
                >
                  <Link href={p.href} style={{ textDecoration: 'none' }}>
                    <div className="card-glass" style={{ overflow: 'hidden', borderColor: p.featured ? 'rgba(184,145,42,0.35)' : undefined, cursor: 'pointer', height: '100%', display: 'flex', flexDirection: 'column', borderRadius: '20px' }}>
                      <div style={{ height: '220px', overflow: 'hidden', position: 'relative' }}>
                        <motion.img
                          src={p.img}
                          alt={p.title}
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.4 }}
                          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                        />
                        {p.featured && (
                          <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(184,145,42,0.9)', color: '#fff', fontSize: '11px', fontWeight: 700, padding: '4px 10px', borderRadius: '20px', letterSpacing: '0.06em' }}>
                            SMART HOME
                          </div>
                        )}
                      </div>
                      <div style={{ padding: '22px 26px', flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px' }}>
                          <div>
                            <p style={{ fontSize: '12px', color: 'var(--gold)', letterSpacing: '0.08em', marginBottom: '4px' }}>{p.sub}</p>
                            <h3 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--text)', lineHeight: 1.1 }}>{p.title}</h3>
                          </div>
                          <span className="tag" style={{ fontSize: '12px', whiteSpace: 'nowrap', flexShrink: 0 }}>{p.tag}</span>
                        </div>
                        <p style={{ fontSize: '15px', color: 'var(--text-3)', lineHeight: 1.65, flex: 1 }}>{p.desc}</p>
                        <motion.div
                          style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--gold)', fontSize: '15px', fontWeight: 600 }}
                          whileHover={{ x: 4 }}
                          transition={{ type: 'spring', stiffness: 400 }}
                        >
                          Ver detalles <ArrowRight size={13} />
                        </motion.div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          {/* Resto del catálogo */}
          <Reveal style={{ marginTop: '20px' }}>
            <p style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--text-3)', marginBottom: '12px' }}>
              También en el catálogo 2026
            </p>
            <div className="grid-cols-5">
              {otrosProductos.map((p) => (
                <Link key={p.href} href={p.href} style={{ textDecoration: 'none' }}>
                  <motion.div
                    whileHover={{ y: -3, boxShadow: '0 8px 24px rgba(0,0,0,0.1)', borderColor: 'rgba(201,169,110,0.3)' }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                    className="card-glass"
                    style={{ borderRadius: '12px', cursor: 'pointer', overflow: 'hidden', height: '100%' }}
                  >
                    {p.img ? (
                      <div style={{ height: '100px', overflow: 'hidden' }}>
                        <img src={p.img} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.4s' }}
                          className="img-zoom" />
                      </div>
                    ) : (
                      <div style={{ height: '60px', background: 'linear-gradient(135deg, rgba(201,169,110,0.08), rgba(201,169,110,0.03))' }} />
                    )}
                    <div style={{ padding: '12px 14px 14px' }}>
                      <p style={{ fontSize: '11px', color: 'var(--gold)', marginBottom: '2px', letterSpacing: '0.05em' }}>{p.sub}</p>
                      <p style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text)', marginBottom: '6px', lineHeight: 1.2 }}>{p.title}</p>
                      <span className="tag" style={{ fontSize: '10px' }}>{p.tag}</span>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </Reveal>

        </div>
      </section>

      {/* ══════════ MOTORIZACIÓN ══════════ */}
      <section className="section grid-bg" style={{ borderTop: '1px solid var(--border)', position: 'relative', overflow: 'hidden' }}>
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.15, 0.08] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          style={{ position: 'absolute', top: '50%', left: '60%', transform: 'translate(-50%,-50%)', width: '600px', height: '400px', borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(184,145,42,1) 0%, transparent 70%)', pointerEvents: 'none' }}
        />

        <div className="container-site" style={{ position: 'relative', zIndex: 1 }}>
          <div className="grid-cols-2-lg">

            <Reveal variant={fadeLeft}>
              <p style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '14px' }}>Tecnología smart</p>
              <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 44px)', fontWeight: 300, lineHeight: 1.08, marginBottom: '16px' }}>
                Motorización<br /><span className="text-gold-gradient">inteligente</span>
              </h2>
              <p style={{ fontSize: '16px', color: 'var(--text-2)', lineHeight: 1.75, marginBottom: '28px' }}>
                Controla todas tus persianas desde el teléfono, con voz o con sensores automáticos según la luz del sol. Compatible con Alexa y Google Home por la app Tuya.
              </p>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '32px' }}>
                {['Alexa', 'Google Home', 'App Tuya'].map((e) => (
                  <motion.span key={e} className="tag" style={{ fontSize: '14px' }} whileHover={{ scale: 1.06 }}>{e}</motion.span>
                ))}
              </div>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} style={{ display: 'inline-block' }}>
                <Link href="/productos/motorizacion" className="btn-primary" style={{ fontSize: '15px', padding: '11px 22px' }}>
                  Ver motorización <ArrowRight size={14} />
                </Link>
              </motion.div>
            </Reveal>

            <motion.div
              className="grid-cols-4-gap"
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
            >
              {smart.map(({ Icon, label, desc }) => (
                <motion.div
                  key={label}
                  variants={fadeUp}
                  whileHover={{ y: -4, boxShadow: '0 12px 32px rgba(0,0,0,0.1)' }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="surface"
                  style={{ padding: '20px 18px', cursor: 'default' }}
                >
                  <motion.div
                    whileHover={{ backgroundColor: 'rgba(184,145,42,0.18)' }}
                    style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(184,145,42,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}
                  >
                    <Icon size={17} color="var(--gold)" />
                  </motion.div>
                  <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text)', marginBottom: '4px', lineHeight: 1.2 }}>{label}</p>
                  <p style={{ fontSize: '14px', color: 'var(--text-3)', lineHeight: 1.5 }}>{desc}</p>
                </motion.div>
              ))}
            </motion.div>

          </div>
        </div>
      </section>

      {/* ══════════ CERTIFICACIONES ══════════ */}
      <section className="section-sm" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="container-site">
          <div className="grid-cols-2-lg">

            <Reveal variant={fadeLeft}>
              <p style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '12px' }}>Calidad garantizada</p>
              <h2 style={{ fontSize: 'clamp(22px, 3vw, 36px)', fontWeight: 300, lineHeight: 1.1, marginBottom: '14px' }}>
                Materiales con <span className="text-gold-gradient">certificaciones</span> internacionales
              </h2>
              <p style={{ fontSize: '15px', color: 'var(--text-3)', lineHeight: 1.7 }}>
                Cada tela trae sus propias certificaciones, indicadas en su ficha técnica. Se las mostramos en la visita.
              </p>
            </Reveal>

            <motion.div
              className="grid-cols-auto"
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
            >
              {certs.map(({ name, desc, logo, bg }) => (
                <motion.div
                  key={name}
                  variants={{ hidden: { opacity: 0, scale: 0.8 }, show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'backOut' } } }}
                  whileHover={{ y: -4, boxShadow: '0 10px 28px rgba(0,0,0,0.1)' }}
                  className="surface"
                  style={{ padding: '16px 12px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'default' }}
                >
                  <div style={{ width: '64px', height: '64px', borderRadius: '10px', background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', padding: bg === '#FFFFFF' ? '6px' : '0' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={logo} alt={name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  </div>
                  <p style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', lineHeight: 1.2 }}>{name}</p>
                  <p style={{ fontSize: '12px', color: 'var(--text-3)', lineHeight: 1.3 }}>{desc}</p>
                </motion.div>
              ))}
            </motion.div>

          </div>
        </div>
      </section>

      {/* ══════════ ZONAS ══════════ */}
      <Reveal>
        <section style={{ borderTop: '1px solid var(--border)', background: 'var(--surface)', padding: '0' }}>
          <div className="container-site" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px 24px', flexWrap: 'wrap', gap: '16px' }}>
            <p style={{ fontSize: '15px', color: 'var(--text-3)', letterSpacing: '0.06em' }}>
              Cobertura: <span style={{ color: 'var(--text-2)', fontWeight: 500 }}>Girardot · Melgar · Ricaurte · Flandes · Bogotá</span>
            </p>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <motion.div animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 2, repeat: Infinity }}>
                <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#22c55e' }} />
              </motion.div>
              <span style={{ fontSize: '15px', color: 'var(--text-3)' }}>Visita de medición sin costo</span>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ══════════ CTA FINAL ══════════ */}
      <section className="section" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="container-site">
          <Reveal>
            <motion.div
              whileHover={{ boxShadow: '0 24px 80px rgba(184,145,42,0.15)' }}
              transition={{ duration: 0.3 }}
              className="grid-cols-cta"
              style={{ background: 'linear-gradient(135deg, rgba(184,145,42,0.08) 0%, rgba(184,145,42,0.02) 100%)', border: '1px solid rgba(184,145,42,0.22)', borderRadius: '20px', padding: 'clamp(36px, 5vw, 64px)' }}
            >
              <div>
                <span className="badge" style={{ marginBottom: '16px', display: 'inline-flex' }}>Cotización gratuita</span>
                <h2 style={{ fontSize: 'clamp(22px, 3.5vw, 40px)', fontWeight: 300, lineHeight: 1.1, marginBottom: '10px' }}>
                  ¿Listo para transformar <span className="text-gold-gradient">tu espacio?</span>
                </h2>
                <p style={{ fontSize: '16px', color: 'var(--text-3)', lineHeight: 1.65 }}>
                  Visitamos tu hogar, tomamos medidas y te entregamos la cotización sin ningún costo. Respondemos el mismo día en horario de atención.
                </p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', minWidth: '180px' }}>
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                  <Link href="/cotizar" className="btn-primary" style={{ justifyContent: 'center', width: '100%' }}>
                    Solicitar cotización <ArrowRight size={14} />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                  <a href="https://wa.me/573202381865" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ justifyContent: 'center', fontSize: '15px', width: '100%' }}>
                    Hablar por WhatsApp
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
