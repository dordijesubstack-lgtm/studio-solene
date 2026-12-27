import { test, expect } from '@playwright/test'
import { formatPrice, studio, treatments } from '../src/content'

test('sample prices and locale-aware currency formatting without conversion', () => {
  expect(studio.currency).toBe('RSD')
  expect(treatments.map(service => service.price)).toEqual([3400, 4800, 4200, 2900, 1800, 1500, 800, 600])
  for (const currency of ['RSD', 'EUR', 'BAM']) {
    expect(formatPrice(3400, 'en', currency)).toMatch(new RegExp('^' + currency + '\\s3,400$'))
    expect(formatPrice(3400, 'sr', currency)).toMatch(new RegExp('^3[.]400\\s' + currency + '$'))
  }
  expect(formatPrice(25.75, 'sr', 'EUR')).toMatch(/^25,75\sEUR$/)
})
