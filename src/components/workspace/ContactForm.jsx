'use client'

import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'

// EmailJS keys (public keys, safe in the browser). Override on Vercel with env variables if you like.
const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_ukxsp76'
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'template_3cj5g56'
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '236kTlwoPbKFTBmNt'

export default function ContactForm() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, { publicKey: PUBLIC_KEY })
      formRef.current.reset()
      setStatus('sent')
    } catch (err) {
      console.error('EmailJS failed', err?.text || err)
      setStatus('error')
    }
  }

  return (
    <form ref={formRef} className="ws-form" onSubmit={onSubmit}>
      <label>
        <span>Name</span>
        <input name="user_name" type="text" autoComplete="name" required />
      </label>
      <label>
        <span>Email</span>
        <input name="user_email" type="email" autoComplete="email" required />
      </label>
      <label>
        <span>Message</span>
        <textarea name="message" rows={5} required />
      </label>
      <button type="submit" className="ws-btn ws-btn--accent ws-btn--block" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      <p className="ws-form__status" role="status">
        {status === 'sent' && 'Thanks — message sent!'}
        {status === 'error' && 'Sorry, that didn’t send. Please email me directly.'}
      </p>
    </form>
  )
}
