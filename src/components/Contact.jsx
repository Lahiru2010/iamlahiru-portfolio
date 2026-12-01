'use client'

import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'

// EmailJS keys (same as your Vue site). These are public keys, safe in the browser.
// You can override them on Vercel with env variables (see README).
const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_ukxsp76'
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'template_3cj5g56'
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '236kTlwoPbKFTBmNt'

export default function Contact({ windowHeight, isMobile }) {
  const formRef = useRef(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [responseMessage, setResponseMessage] = useState('')

  const sendEmail = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, {
        publicKey: EMAILJS_PUBLIC_KEY,
      })
      setResponseMessage('Request sent successfully !')
      setName('')
      setEmail('')
      setMessage('')
    } catch (error) {
      console.error('FAILED...', error?.text || error)
      setResponseMessage('Request failed!')
    } finally {
      setIsLoading(false)
      setTimeout(() => setResponseMessage(''), 5000)
    }
  }

  return (
    <div className="contact" style={!isMobile && windowHeight ? { height: windowHeight + 'px' } : undefined}>
      <motion.div
        className="contact-page"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="contact-container">
          <div className="contact-section">
            <div className="contact-details-container">
              <div className="contact-info-container">
                <div className="contact-title">CONTACT ME</div>
                <div className="contact-sub-title">LET&apos;S GET IN TOUCH</div>
                <div className="contact-desc">
                  Feel free to contact me via social media or email, <br />
                  and let me know how I can assist you with your requirements.
                </div>
                <div className="contact-link-list">
                  <a href="https://www.linkedin.com/in/lahirucb/" target="_blank" rel="noopener noreferrer" className="link-item">LinkedIn</a>
                  <a href="https://iamlahiru.medium.com/" target="_blank" rel="noopener noreferrer" className="link-item">Medium</a>
                  <a href="https://dribbble.com/Lahiru191" target="_blank" rel="noopener noreferrer" className="link-item">Dribble</a>
                  <a href="https://www.behance.net/iamlahiru" target="_blank" rel="noopener noreferrer" className="link-item">Behance</a>
                  <a href="https://www.instagram.com/lahi2010/" target="_blank" rel="noopener noreferrer" className="link-item">Instagram</a>
                </div>
              </div>

              <div className="contact-form-container">
                <div className="contact-form">
                  <form ref={formRef} onSubmit={sendEmail}>
                    <div className="form-input-container">
                      <input type="text" placeholder="Name" name="user_name" id="user_name" value={name} onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div className="form-input-container">
                      <input type="text" placeholder="Email" name="user_email" id="user_email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className="form-input-container">
                      <textarea placeholder="Message" name="message" id="message" value={message} onChange={(e) => setMessage(e.target.value)}></textarea>
                    </div>
                    <div className="form-input-container">
                      <input type="submit" className={`contact-btn-send ${isLoading ? 'disabled' : ''}`} value="SEND" disabled={isLoading} />
                    </div>
                    <div className="message-container">
                      {responseMessage && <div className="message">{responseMessage}</div>}
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-section">
          <footer>
            <div className="footer-container">
              <div className="footer-left">
                <span>Made with </span>
                <span className="heart"></span> <span>by Lahiru Chathuranga</span>
              </div>
              <div className="footer-right">{new Date().getFullYear()} All rights reserved</div>
            </div>
          </footer>
        </div>
      </motion.div>
    </div>
  )
}
