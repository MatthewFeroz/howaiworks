import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Footer from '../components/Footer'

export default function NotFoundPage() {
  useEffect(() => {
    document.title = 'Page not found | howaiworks.io'
  }, [])

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', padding: '0 24px' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ textAlign: 'center', padding: '72px 0 40px' }}
      >
        <h1 style={{
          fontSize: 'clamp(24px, 5vw, 38px)',
          fontWeight: 700,
          lineHeight: 1.2,
          marginBottom: 12,
          letterSpacing: -0.5,
        }}>
          This page{' '}
          <span style={{ color: 'var(--brand)' }}>doesn't exist.</span>
        </h1>
        <p style={{
          fontSize: 17,
          color: 'var(--text-secondary)',
          maxWidth: 420,
          margin: '0 auto 32px',
          lineHeight: 1.5,
        }}>
          Check the address for a typo, or pick a lesson from the home page.
        </p>
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '14px 28px',
            background: 'var(--brand)',
            color: '#0a0a0b',
            fontSize: 15,
            fontWeight: 600,
            fontFamily: 'var(--font-body)',
            borderRadius: 999,
            textDecoration: 'none',
            boxShadow: '0 0 20px rgba(248, 95, 0, 0.3)',
          }}
        >
          See all lessons
          <span style={{ fontSize: 18 }}>→</span>
        </Link>
      </motion.div>

      <Footer />
    </div>
  )
}
