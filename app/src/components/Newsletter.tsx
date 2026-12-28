'use client'

import React, { useEffect, useState } from 'react'
import { ApiError, subscribeNewsletter } from '@/lib/api'
import { MaskLines } from '@/components/motion/MaskLines'
import { Reveal } from '@/components/motion/Reveal'
import { Button } from '@/components/ui/Button'

const FIELDS = [
  { name: 'firstName', label: 'First name', type: 'text', autoComplete: 'given-name' },
  { name: 'lastName', label: 'Last name', type: 'text', autoComplete: 'family-name' },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email', required: true },
  { name: 'phone', label: 'Contact number', type: 'tel', autoComplete: 'tel' },
  { name: 'area', label: 'Area / City', type: 'text', autoComplete: 'address-level2', wide: true },
] as const

export default function Newsletter() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    area: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  // Until the page is interactive, a submit would reload it and lose the details
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    setSuccess(false)

    try {
      const payload = {
        email: formData.email,
        first_name: formData.firstName || undefined,
        last_name: formData.lastName || undefined,
        phone: formData.phone || undefined,
        area: formData.area || undefined,
        source: 'footer' as const,
      }
      await subscribeNewsletter(payload)
      setSuccess(true)
      setFormData({ firstName: '', lastName: '', email: '', phone: '', area: '' })
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'We could not sign you up just now. Please try again shortly.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="wrap newsletter" aria-label="Newsletter sign-up">
      <Reveal className="label">(Never miss a piece)</Reveal>
      <MaskLines className="display display--lg" lines={['first to see', <span className="light" key="l">new arrivals.</span>]} />
      <Reveal as="p" className="lead lead--sm newsletter__lead">
        Please follow us on social media for new stock updates — or join our list. New pieces drop every week and the
        best ones go fast.
      </Reveal>
      {success ? (
        <p className="newsletter__done" role="status">
          you&apos;re on the list. see you at the next drop.
        </p>
      ) : (
        <Reveal>
          <form className="newsletter__form" onSubmit={handleSubmit} aria-label="Newsletter subscription form">
            {FIELDS.map((f) => (
              <div key={f.name} className={'wide' in f ? 'newsletter__wide' : undefined}>
                <label htmlFor={`nl-${f.name}`} className="field__label">
                  {f.label}
                  {'required' in f && ' *'}
                </label>
                <input
                  id={`nl-${f.name}`}
                  name={f.name}
                  type={f.type}
                  autoComplete={f.autoComplete}
                  required={'required' in f}
                  value={formData[f.name]}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="field"
                />
              </div>
            ))}
            {error && (
              <p className="newsletter__error" role="alert">
                {error}
              </p>
            )}
            <div className="newsletter__submit">
              <Button type="submit" disabled={!ready || isLoading}>
                {isLoading ? 'Subscribing…' : <>Subscribe &rarr;</>}
              </Button>
            </div>
          </form>
        </Reveal>
      )}
      <p className="note">No spam. Unsubscribe anytime.</p>
    </section>
  )
}
