/**
 * Initializes the hamburger menu toggle.
 * Toggles the 'active' class on the hamburger button and the navigation menu,
 * updates the aria-expanded attribute for accessibility, and closes on outside click,
 * Escape key, or nav link click.
 */
export function initHamburgerMenu() {
  const hamburger = document.querySelector('.hamburger')
  const nav = document.querySelector('nav')
  const langToggle = document.getElementById('lang-toggle')
  const langMenu = document.getElementById('lang-menu')

  if (!hamburger || !nav) return

  const closeLangMenu = () => {
    if (langToggle && langMenu) {
      langToggle.setAttribute('aria-expanded', 'false')
      langMenu.hidden = true
    }
  }

  const closeMenu = () => {
    hamburger.setAttribute('aria-expanded', 'false')
    hamburger.classList.remove('active')
    nav.classList.remove('active')
  }

  hamburger.addEventListener('click', (e) => {
    e.stopPropagation()
    closeLangMenu()
    const expanded = hamburger.getAttribute('aria-expanded') === 'true'
    hamburger.setAttribute('aria-expanded', !expanded)
    hamburger.classList.toggle('active')
    nav.classList.toggle('active')
  })

  // Close menu when clicking any navigation link
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (nav.classList.contains('active')) {
        closeMenu()
      }
    })
  })

  // Close menu on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('active')) {
      closeMenu()
      hamburger.focus()
    }
  })
}

/**
 * Initializes the language selection menu.
 * Toggles the language menu visibility, switches the selected language,
 * and closes the menu when clicking outside.
 *
 * @param {function(string): void} switchLang - Function to switch language and reload.
 */
export function initLanguageMenu(switchLang) {
  const langToggle = document.getElementById('lang-toggle')
  const langMenu = document.getElementById('lang-menu')

  if (!langToggle || !langMenu) return

  langToggle.addEventListener('click', () => {
    const expanded = langToggle.getAttribute('aria-expanded') === 'true'
    langToggle.setAttribute('aria-expanded', !expanded)
    langMenu.hidden = expanded
  })

  langMenu.querySelectorAll('button').forEach(item => {
    item.addEventListener('click', () => {
      const lang = item.getAttribute('data-lang')
      langToggle.setAttribute('aria-expanded', 'false')
      langMenu.hidden = true

      if (lang && lang !== window.currentLang) {
        switchLang(lang)
      }
    })
  })

  document.addEventListener('click', (e) => {
    if (!langToggle.contains(e.target) && !langMenu.contains(e.target)) {
      langToggle.setAttribute('aria-expanded', 'false')
      langMenu.hidden = true
    }
  })
}

/**
 * Initializes the light/dark theme toggle button.
 * Loads saved theme from localStorage and updates the UI accordingly.
 * Toggles between 'light' and 'dark' themes and updates localStorage.
 *
 */
export function initThemeToggle() {
  const themeToggleBtn = document.getElementById('theme-toggle')
  if (!themeToggleBtn) return

  const iconSun = themeToggleBtn.querySelector('.icon-sun')
  const iconMoon = themeToggleBtn.querySelector('.icon-moon')

  function updateToggleIcon(theme) {
    if (!iconSun || !iconMoon) return

    if (theme === 'dark') {
      iconSun.style.display = 'block'
      iconMoon.style.display = 'none'
      themeToggleBtn.setAttribute('aria-pressed', 'true')
    } else {
      iconSun.style.display = 'none'
      iconMoon.style.display = 'block'
      themeToggleBtn.setAttribute('aria-pressed', 'false')
    }
  }

  const savedTheme = document.documentElement.getAttribute('data-theme') || localStorage.getItem('theme') || 'light'
  document.documentElement.setAttribute('data-theme', savedTheme)
  updateToggleIcon(savedTheme)

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme')
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark'
    document.documentElement.setAttribute('data-theme', newTheme)
    localStorage.setItem('theme', newTheme)
    updateToggleIcon(newTheme)
  })
}

/**
 * Initializes the copy Docker command button.
 *
 */
export function initCopyDockerCmd() {
  const btn = document.getElementById('copy-btn')
  const iconCopy = document.getElementById('icon-copy')
  const iconCheck = document.getElementById('icon-check')
  if (!btn || !iconCopy || !iconCheck) return
  btn.addEventListener('click', async () => {
    const cmd = document.getElementById('dockerCmd')
    if (!cmd) return
    try {
      await navigator.clipboard.writeText(cmd.textContent)

      // Swap icons
      iconCopy.style.display = 'none'
      iconCheck.style.display = 'inline'
      setTimeout(() => {
        iconCheck.style.display = 'none'
        iconCopy.style.display = 'inline'
      }, 2000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  })
}

/**
 * Loads the GitHub buttons script once the page has finished its own DOM updates
 * (translations, theme, etc.) and the browser is idle. The script reads layout, so
 * loading it while layout is dirty would cause a forced reflow.
 */
export function initGitHubButton() {
  if (!document.querySelector('.github-button')) return

  const load = () => {
    const script = document.createElement('script')
    script.src = 'https://buttons.github.io/buttons.js'
    script.async = true
    document.body.appendChild(script)
  }

  const onIdle = () => {
    if ('requestIdleCallback' in window) {
      requestIdleCallback(load, { timeout: 2000 })
    } else {
      setTimeout(load, 200)
    }
  }

  // Wait for a rendered frame so pending style/layout work is flushed first
  requestAnimationFrame(() => setTimeout(onIdle, 0))
}

/**
 * Updates the footer year element with the current year.
 */
export function updateFooterYear() {
  const yearElem = document.getElementById('year')
  if (yearElem) {
    yearElem.textContent = new Date().getFullYear()
  }
}

/**
 * Initializes the dismissible cookie notice banner.
 */
export function initCookieNotice() {
  const notice = document.getElementById('cookie-notice')
  const okBtn = document.getElementById('cookie-notice-ok')
  if (!notice || !okBtn) return

  const storageKey = 'cookie-notice-dismissed'
  try {
    if (localStorage.getItem(storageKey) === 'true') {
      notice.hidden = true
      return
    }
  } catch {
    // Ignore storage errors in restricted contexts
  }

  okBtn.addEventListener('click', () => {
    notice.hidden = true
    try {
      localStorage.setItem(storageKey, 'true')
    } catch {
      // Ignore storage errors in restricted contexts
    }
  })
}
