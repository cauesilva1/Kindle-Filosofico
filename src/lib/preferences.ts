import { loadJson, saveJson, storageKeys } from './storage'

export type Theme = 'light' | 'dark'
export type FontSize = 'base' | 'medium' | 'large'

const FONT_SCALE: Record<FontSize, string> = {
  base: '1.125rem',
  medium: '1.3125rem',
  large: '1.5rem',
}

export function getTheme(): Theme {
  return loadJson<Theme>(storageKeys.theme, 'light')
}

export function setTheme(theme: Theme): void {
  saveJson(storageKeys.theme, theme)
  applyTheme(theme)
}

export function getFontSize(): FontSize {
  return loadJson<FontSize>(storageKeys.fontSize, 'medium')
}

export function setFontSize(size: FontSize): void {
  saveJson(storageKeys.fontSize, size)
  applyFontSize(size)
}

export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) {
    meta.setAttribute('content', theme === 'dark' ? '#1a1612' : '#f3eee4')
  }
}

export function applyFontSize(size: FontSize): void {
  document.documentElement.style.setProperty(
    '--reader-font-size',
    FONT_SCALE[size],
  )
}

export function initPreferences(): { theme: Theme; fontSize: FontSize } {
  const theme = getTheme()
  const fontSize = getFontSize()
  applyTheme(theme)
  applyFontSize(fontSize)
  return { theme, fontSize }
}

export function cycleFontSize(current: FontSize): FontSize {
  const order: FontSize[] = ['base', 'medium', 'large']
  const next = order[(order.indexOf(current) + 1) % order.length]
  setFontSize(next)
  return next
}
