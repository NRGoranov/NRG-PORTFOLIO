// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { arrivalKind, contactChannel } from '@/lib/contact-click'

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

describe('arrivalKind', () => {
  const own = 'www.nrgtrw.com'
  it('sorts referrers into kinds', () => {
    expect(arrivalKind('', own)).toBe('direct')
    expect(arrivalKind('https://www.google.com/', own)).toBe('search')
    expect(arrivalKind('https://www.google.bg/', own)).toBe('search')
    expect(arrivalKind('android-app://com.google.android.googlequicksearchbox/', own)).toBe('search')
    expect(arrivalKind('https://duckduckgo.com/', own)).toBe('search')
    expect(arrivalKind('https://gemini.google.com/', own)).toBe('ai')
    expect(arrivalKind('https://chatgpt.com/', own)).toBe('ai')
    expect(arrivalKind('https://l.instagram.com/', own)).toBe('social')
    expect(arrivalKind('https://t.co/abc', own)).toBe('social')
    expect(arrivalKind('https://nrgtrw.com/services', own)).toBe('internal')
    expect(arrivalKind('https://www.nrgtrw.com/', own)).toBe('internal')
    expect(arrivalKind('https://gola-handcrafted.eu/', own)).toBe('other-site')
    expect(arrivalKind('https://notgoogle.com/', own)).toBe('other-site')
    expect(arrivalKind('not a url', own)).toBe('other-site')
  })
})
