import React, { useState } from 'react';

const AboutUs = () => {
  // Simple state for button hover effects to keep inline styles clean
  const [hoveredBtn, setHoveredBtn] = useState(null);

  return (
    <div style={styles.pageWrapper}>
      
      {/* ==========================================
          HERO SECTION (Retail & Lifestyle)
      ========================================== */}
      <section style={styles.heroSection}>
        <div style={styles.container}>
          <div style={styles.heroLayout}>
            <div style={styles.heroTextContent}>
              <div style={styles.badge}>✨ Curated for You</div>
              <h1 style={styles.heroTitle}>
                We bring <span style={styles.textHighlight}>style</span> to your doorstep.
              </h1>
              <p style={styles.heroSubtitle}>
                A passionate team of curators and creators dedicated to finding the highest quality products for your everyday life.
              </p>
              
              <div style={styles.buttonGroup}>
                <button 
                  style={{
                    ...styles.btn, 
                    ...styles.btnPrimary, 
                    transform: hoveredBtn === 'primary' ? 'translateY(-2px)' : 'translateY(0)',
                    boxShadow: hoveredBtn === 'primary' ? '0 10px 25px -5px rgba(79, 70, 229, 0.4)' : '0 4px 6px -1px rgba(79, 70, 229, 0.2)'
                  }}
                  onMouseEnter={() => setHoveredBtn('primary')}
                  onMouseLeave={() => setHoveredBtn(null)}
                >
                  Shop the Collection
                </button>
                <button 
                  style={{
                    ...styles.btn, 
                    ...styles.btnSecondary,
                    backgroundColor: hoveredBtn === 'secondary' ? '#f3f4f6' : 'transparent'
                  }}
                  onMouseEnter={() => setHoveredBtn('secondary')}
                  onMouseLeave={() => setHoveredBtn(null)}
                >
                  Read Our Story
                </button>
              </div>
            </div>
            
            <div style={styles.heroImageWrapper}>
              {/* E-commerce fashion/store image */}
              <img 
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Modern clothing boutique" 
                style={styles.heroImage}
              />
              <div style={styles.imageBackdrop}></div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          STATS SECTION (Customer-focused)
      ========================================== */}
      <section style={styles.statsSection}>
        <div style={styles.container}>
          <div style={styles.statsGrid}>
            <div style={styles.statItem}>
              <h3 style={styles.statNumber}>50k+</h3>
              <p style={styles.statLabel}>Happy Customers</p>
            </div>
            <div style={styles.statItem}>
              <h3 style={styles.statNumber}>500+</h3>
              <p style={styles.statLabel}>Curated Products</p>
            </div>
            <div style={styles.statItem}>
              <h3 style={styles.statNumber}>100%</h3>
              <p style={styles.statLabel}>Quality Guarantee</p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          ABOUT SECTION (E-commerce Story)
      ========================================== */}
      <section style={styles.aboutSection}>
        <div style={styles.container}>
          
          {/* Story Block */}
          <div style={{ ...styles.splitLayout, marginBottom: '80px' }}>
            <img 
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
              alt="Customer service and packaging" 
              style={styles.aboutImage}
            />
            <div style={styles.aboutText}>
              <h2 style={styles.sectionTitle}>Our Story</h2>
              <p style={styles.paragraph}>
                Welcome to our store! We started in a small boutique with a simple idea: high-quality goods shouldn't be inaccessible. Shopping should be an experience, not a chore.
              </p>
              <p style={styles.paragraph}>
                Today, we ship globally, bringing you carefully selected pieces that make you feel confident and comfortable. We partner directly with artisans to cut out the middleman and pass the savings to you.
              </p>
            </div>
          </div>

          {/* Mission Block */}
          <div style={{ ...styles.splitLayout, flexDirection: 'row-reverse' }}>
            <img 
              src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
              alt="Beautifully arranged shop displays" 
              style={styles.aboutImage}
            />
            <div style={styles.aboutText}>
              <h2 style={styles.sectionTitle}>Our Mission</h2>
              <p style={styles.paragraph}>
                Our mission is to provide sustainable, beautifully crafted goods while maintaining ethical sourcing from start to finish.
              </p>
              <p style={styles.paragraph}>
                We believe in total transparency, supporting independent makers, and putting our customers first in every single package we send out the door.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ==========================================
          CTA / NEWSLETTER SECTION
      ========================================== */}
      <section style={styles.contactSection}>
        <div style={styles.container}>
          <div style={styles.contactCard}>
            <h2 style={styles.contactTitle}>Ready to discover your next favorite item?</h2>
            <p style={styles.contactText}>Join our newsletter and get 15% off your first order today.</p>
            <div style={styles.contactInfo}>
              <span style={styles.infoItem}>📦 Free Shipping over $50</span>
              <span style={styles.infoItem}>↩️ 7-Day Free Returns</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

// --- STYLES ---
const colors = {
  bg: '#ffffff',
  surface: '#f9fafb',
  primary: '#4f46e5', // Deep Indigo (Looks great for high-end retail)
  textMain: '#111827', // Dark Slate
  textMuted: '#4b5563',
  border: '#e5e7eb'
};

const styles = {
  pageWrapper: {
    fontFamily: '"Inter", system-ui, -apple-system, sans-serif',
    backgroundColor: colors.bg,
    color: colors.textMain,
    lineHeight: '1.5',
    margin: 0,
    padding: 0,
    overflowX: 'hidden',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 5%',
  },

  // Hero
  heroSection: {
    padding: '100px 0 60px 0',
    backgroundColor: '#f8fafc',
    background: 'radial-gradient(circle at top left, #f1f5f9 0%, #ffffff 100%)',
  },
  heroLayout: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '60px',
  },
  heroTextContent: {
    flex: '1 1 500px',
  },
  badge: {
    display: 'inline-block',
    padding: '6px 14px',
    backgroundColor: '#e0e7ff',
    color: colors.primary,
    borderRadius: '999px',
    fontSize: '0.875rem',
    fontWeight: '600',
    marginBottom: '24px',
  },
  heroTitle: {
    fontSize: '4rem',
    fontWeight: '800',
    lineHeight: '1.1',
    letterSpacing: '-0.02em',
    margin: '0 0 24px 0',
    color: '#0f172a',
  },
  textHighlight: {
    color: colors.primary,
  },
  heroSubtitle: {
    fontSize: '1.25rem',
    color: colors.textMuted,
    marginBottom: '40px',
    maxWidth: '480px',
  },
  buttonGroup: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap',
  },
  btn: {
    padding: '14px 32px',
    fontSize: '1rem',
    fontWeight: '600',
    borderRadius: '999px', // Pill shape
    cursor: 'pointer',
    border: 'none',
    transition: 'all 0.3s ease',
  },
  btnPrimary: {
    backgroundColor: colors.primary,
    color: '#ffffff',
  },
  btnSecondary: {
    color: colors.textMain,
    border: `2px solid ${colors.border}`,
  },
  heroImageWrapper: {
    flex: '1 1 400px',
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: 'auto',
    borderRadius: '24px',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
    position: 'relative',
    zIndex: 2,
  },
  imageBackdrop: {
    position: 'absolute',
    top: '20px',
    right: '-20px',
    bottom: '-20px',
    left: '20px',
    backgroundColor: '#e0e7ff',
    borderRadius: '24px',
    zIndex: 1,
  },

  // Stats
  statsSection: {
    padding: '60px 0',
    borderBottom: `1px solid ${colors.border}`,
  },
  statsGrid: {
    display: 'flex',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    gap: '30px',
    textAlign: 'center',
  },
  statItem: {
    flex: '1 1 200px',
  },
  statNumber: {
    fontSize: '3rem',
    fontWeight: '800',
    color: colors.primary,
    margin: '0 0 8px 0',
  },
  statLabel: {
    fontSize: '1rem',
    color: colors.textMuted,
    fontWeight: '500',
    margin: 0,
  },

  // About 
  aboutSection: {
    padding: '100px 0',
  },
  splitLayout: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '60px',
  },
  aboutImage: {
    flex: '1 1 400px',
    width: '100%',
    borderRadius: '20px',
    objectFit: 'cover',
    boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.1)',
  },
  aboutText: {
    flex: '1 1 400px',
  },
  sectionTitle: {
    fontSize: '2.25rem',
    fontWeight: '700',
    marginBottom: '24px',
    color: '#0f172a',
  },
  paragraph: {
    fontSize: '1.125rem',
    color: colors.textMuted,
    marginBottom: '20px',
    lineHeight: '1.7',
  },

  // Contact CTA
  contactSection: {
    padding: '0 0 100px 0',
  },
  contactCard: {
    backgroundColor: colors.surface,
    borderRadius: '32px',
    padding: '60px 40px',
    textAlign: 'center',
    border: `1px solid ${colors.border}`,
  },
  contactTitle: {
    fontSize: '2.5rem',
    fontWeight: '700',
    margin: '0 0 16px 0',
    color: '#0f172a',
  },
  contactText: {
    fontSize: '1.25rem',
    color: colors.textMuted,
    marginBottom: '40px',
  },
  contactInfo: {
    display: 'flex',
    justifyContent: 'center',
    gap: '24px',
    flexWrap: 'wrap',
  },
  infoItem: {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '12px 24px',
    backgroundColor: '#ffffff',
    borderRadius: '999px',
    fontWeight: '500',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    border: `1px solid ${colors.border}`,
  }
};

export default AboutUs;