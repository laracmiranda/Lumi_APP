// Tema claro/escuro: segue o sistema; o botão escolhe um e lembra (só neste navegador).
;(function () {
  var KEY = 'lumi-theme'
  var root = document.documentElement

  function read() {
    try {
      return localStorage.getItem(KEY)
    } catch (e) {
      return null
    }
  }

  function save(theme) {
    try {
      localStorage.setItem(KEY, theme)
    } catch (e) {
      /* sem armazenamento: vale só nesta visita */
    }
  }

  function systemDark() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
  }

  function current() {
    return root.getAttribute('data-theme') || (systemDark() ? 'dark' : 'light')
  }

  /** Capturas de tela acompanham o tema escolhido (as <source> só seguem o sistema). */
  function swapShots(theme) {
    var pictures = document.querySelectorAll('picture')
    for (var i = 0; i < pictures.length; i++) {
      var source = pictures[i].querySelector('source')
      var img = pictures[i].querySelector('img')
      if (!img) continue
      var dark = img.getAttribute('data-dark') || (source && source.getAttribute('srcset'))
      var light = img.getAttribute('data-light') || img.getAttribute('src')
      img.setAttribute('data-dark', dark)
      img.setAttribute('data-light', light)
      if (source) source.remove()
      img.setAttribute('src', theme === 'dark' ? dark : light)
    }
  }

  /** O botão diz o que vai acontecer ao clicar (leitores de tela e dica ao passar o mouse). */
  function label(btn) {
    var text = current() === 'dark' ? 'Mudar para o tema claro' : 'Mudar para o tema escuro'
    btn.setAttribute('aria-label', text)
    btn.setAttribute('title', text)
  }

  function apply(theme) {
    root.setAttribute('data-theme', theme)
    swapShots(theme)
  }

  var stored = read()
  if (stored === 'dark' || stored === 'light') root.setAttribute('data-theme', stored)

  document.addEventListener('DOMContentLoaded', function () {
    if (stored === 'dark' || stored === 'light') swapShots(stored)
    var btn = document.getElementById('theme-toggle')
    if (!btn) return
    label(btn)
    btn.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark'
      apply(next)
      save(next)
      label(btn)
    })
  })
})()
