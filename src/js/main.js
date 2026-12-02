import { initGA } from './ga.js'
import { loadInitialLanguage, switchLang } from './i18n.js'
import {
  initHamburgerMenu,
  initLanguageMenu,
  initThemeToggle,
  initCopyDockerCmd,
  initGitHubButton,
  updateFooterYear
} from './ui.js'

// Wait for DOM to be fully loaded before initializing the app
window.addEventListener('DOMContentLoaded', async () => {
  try {
    // Initialize Google Analytics
    initGA('G-LVWBMJM882')

    // Load and apply the correct language based on ?lang or localStorage
    await loadInitialLanguage()

    // Initialize UI components
    initHamburgerMenu()          // Mobile nav toggle
    initLanguageMenu(switchLang) // Language dropdown logic
    initThemeToggle()            // Light/dark mode toggle
    initCopyDockerCmd()          // Copy Docker command to clipboard
    updateFooterYear()           // Set current year in footer
    initGitHubButton()           // Load GitHub star button after DOM updates
  } catch (err) {
    console.error('Error during app initialization:', err)
  }
})
