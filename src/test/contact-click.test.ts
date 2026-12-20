// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { contactChannel } from '@/lib/contact-click'

const first = (html: string) => {
  document.body.innerHTML = html
  return document.body.querySelector('[data-t]') ?? document.body.firstElementChild!
}

describe('contactChannel', () => {
  it('names the channel without the address or number', () => {
    expect(contactChannel(first('<a href="mailto:a@b.co"><span data-t>x</span></a>'))).toBe('email')
    expect(contactChannel(first('<a href="tel:+359000">x</a>'))).toBe('phone')
    expect(contactChannel(first('<a href="https://wa.me/359000">x</a>'))).toBe('whatsapp')
    expect(contactChannel(first('<button aria-label="Отвори чата" aria-expanded="false">x</button>'))).toBe('chat')
  })

  it('ignores other links, other buttons and closing the chat', () => {
    expect(contactChannel(first('<a href="/contact">x</a>'))).toBeNull()
    expect(contactChannel(first('<button aria-label="Menu" aria-expanded="false">x</button>'))).toBeNull()
    expect(contactChannel(first('<button aria-label="Open chat" aria-expanded="true">x</button>'))).toBeNull()
  })
})
