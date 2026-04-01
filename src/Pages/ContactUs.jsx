import React, { useState } from 'react';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    orderNumber: '',
    message: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [hoveredBtn, setHoveredBtn] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Support request submitted:', formData);
    setIsSubmitted(true);
    
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', orderNumber: '', message: '' });
    }, 5000);
  };

  return (
    <div style={styles.pageWrapper}>
      
      {/* ==========================================
          HERO BANNER
      ========================================== */}
      <div style={styles.heroBanner}>
        <img 
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
          alt="Premium store aesthetic" 
          style={styles.heroImage}
        />
        <div style={styles.heroOverlay}>
          <h1 style={styles.heroTitle}>Client Services</h1>
        </div>
      </div>

      <section style={styles.contactSection}>
        <div style={styles.container}>
          
          <div style={styles.grid}>
            
            {/* LEFT SIDE: Minimalist Info */}
            <div style={styles.infoSide}>
              <h2 style={styles.sectionTitle}>Get in Touch</h2>
              <p style={styles.infoText}>
                Our Client Advisors are available to assist you with inquiries regarding your order, styling advice, or product details.
              </p>
              
              <div style={styles.infoDivider}></div>

              <div style={styles.infoBlock}>
                <h4 style={styles.blockTitle}>Boutique Location</h4>
                <p style={styles.blockText}>
                  128 High Street<br/>
                  London, UK W1U 4QG
                </p>
              </div>

              <div style={styles.infoBlock}>
                <h4 style={styles.blockTitle}>Contact Details</h4>
                <p style={styles.blockText}>
                  concierge@maison.com<br/>
                  +44 20 7123 4567
                </p>
              </div>

              <div style={styles.infoBlock}>
                <h4 style={styles.blockTitle}>Operating Hours</h4>
                <p style={styles.blockText}>
                  Monday to Saturday: 10am - 7pm<br/>
                  Sunday: 12pm - 6pm
                </p>
              </div>
            </div>

            {/* RIGHT SIDE: Elegant Form */}
            <div style={styles.formSide}>
              {isSubmitted ? (
                <div style={styles.successMessage}>
                  <h3 style={styles.successTitle}>Inquiry Received</h3>
                  <p style={styles.successText}>Thank you. A Client Advisor will respond to your message within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={styles.form}>
                  <div style={styles.inputRow}>
                    <div style={{...styles.inputGroup, flex: 1}}>
                      <label htmlFor="name" style={styles.label}>Name</label>
                      <input 
                        type="text" 
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        style={styles.input}
                      />
                    </div>

                    <div style={{...styles.inputGroup, flex: 1}}>
                      <label htmlFor="orderNumber" style={styles.label}>Order Reference</label>
                      <input 
                        type="text" 
                        id="orderNumber"
                        name="orderNumber"
                        value={formData.orderNumber}
                        onChange={handleChange}
                        style={styles.input}
                      />
                    </div>
                  </div>

                  <div style={styles.inputGroup}>
                    <label htmlFor="email" style={styles.label}>Email</label>
                    <input 
                      type="email" 
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      style={styles.input}
                    />
                  </div>

                  <div style={styles.inputGroup}>
                    <label htmlFor="message" style={styles.label}>Message</label>
                    <textarea 
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="4"
                      style={{...styles.input, resize: 'vertical'}}
                    />
                  </div>

                  <button 
                    type="submit"
                    style={{
                      ...styles.submitButton,
                      backgroundColor: hoveredBtn ? '#333333' : '#111111',
                    }}
                    onMouseEnter={() => setHoveredBtn(true)}
                    onMouseLeave={() => setHoveredBtn(false)}
                  >
                    Submit Inquiry
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

// --- STYLES ---
const colors = {
  bg: '#F9F8F6', // Soft stone/alabaster
  textMain: '#1A1A1A', // Off-black
  textMuted: '#666666',
  border: '#D1CDCB' // Warm grey border
};

const styles = {
  pageWrapper: {
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    backgroundColor: colors.bg,
    color: colors.textMain,
    lineHeight: '1.6',
    margin: 0,
    padding: 0,
  },
  
  // Hero Banner
  heroBanner: {
    position: 'relative',
    height: '40vh',
    minHeight: '300px',
    backgroundColor: '#000',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    opacity: 0.7,
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroTitle: {
    color: '#ffffff',
    fontSize: '3.5rem',
    fontWeight: '300', // Thin, elegant weight
    letterSpacing: '2px',
    textTransform: 'uppercase',
    margin: 0,
  },

  container: {
    maxWidth: '1000px', // Slightly narrower for an editorial feel
    margin: '0 auto',
    padding: '0 5%',
  },
  contactSection: {
    padding: '80px 0 120px 0',
  },

  // Layout Grid
  grid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '80px',
  },

  // Left Side (Info)
  infoSide: {
    flex: '1 1 300px',
  },
  sectionTitle: {
    fontSize: '2rem',
    fontWeight: '400',
    margin: '0 0 20px 0',
    letterSpacing: '1px',
  },
  infoText: {
    color: colors.textMuted,
    marginBottom: '40px',
    fontSize: '1rem',
  },
  infoDivider: {
    height: '1px',
    backgroundColor: colors.border,
    marginBottom: '40px',
  },
  infoBlock: {
    marginBottom: '30px',
  },
  blockTitle: {
    margin: '0 0 8px 0',
    fontSize: '0.85rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    color: colors.textMain,
  },
  blockText: {
    margin: 0,
    color: colors.textMuted,
    fontSize: '0.95rem',
  },

  // Right Side (Form)
  formSide: {
    flex: '1 1 450px',
    paddingTop: '10px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '30px',
  },
  inputRow: {
    display: 'flex',
    gap: '30px',
    flexWrap: 'wrap',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontSize: '0.85rem',
    fontWeight: '500',
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  // Minimalist underline inputs
  input: {
    padding: '10px 0',
    border: 'none',
    borderBottom: `1px solid ${colors.border}`,
    backgroundColor: 'transparent',
    fontSize: '1rem',
    color: colors.textMain,
    outline: 'none',
    fontFamily: 'inherit',
    transition: 'border-color 0.3s ease',
  },
  // Sharp, solid button
  submitButton: {
    padding: '18px 0',
    color: '#ffffff',
    border: 'none',
    fontSize: '0.9rem',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: '2px',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
    marginTop: '20px',
    width: '100%',
  },
  successMessage: {
    textAlign: 'center',
    padding: '60px 40px',
    backgroundColor: '#ffffff',
    border: `1px solid ${colors.border}`,
  },
  successTitle: {
    fontSize: '1.5rem',
    fontWeight: '400',
    margin: '0 0 15px 0',
  },
  successText: {
    margin: 0,
    color: colors.textMuted,
  }
};

export default ContactUs;