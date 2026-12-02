// Detalhes da página: a cena do topo segue a hora de quem visita (como no app) e as abas da seção "Por dentro do app".
;(function () {
  /** Dia 6h–17h, entardecer 17h–19h, noite 19h–6h (mesmas faixas do app). */
  function period(hour) {
    if (hour >= 6 && hour < 17) return 'day'
    if (hour >= 17 && hour < 19) return 'dusk'
    return 'night'
  }

  function heroArt() {
    var art = document.getElementById('hero-art')
    if (!art) return
    var src = art.getAttribute('data-' + period(new Date().getHours()))
    if (src && art.getAttribute('src') !== src) art.setAttribute('src', src)
  }

  function tabs() {
    var list = document.querySelector('.tabs')
    if (!list) return
    var buttons = list.querySelectorAll('[role="tab"]')
    function select(button) {
      for (var i = 0; i < buttons.length; i++) {
        var on = buttons[i] === button
        buttons[i].setAttribute('aria-selected', on ? 'true' : 'false')
        buttons[i].tabIndex = on ? 0 : -1
        var panel = document.getElementById(buttons[i].getAttribute('aria-controls'))
        if (panel) panel.hidden = !on
      }
    }
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].tabIndex = buttons[i].getAttribute('aria-selected') === 'true' ? 0 : -1
      buttons[i].addEventListener('click', function () {
        select(this)
      })
      buttons[i].addEventListener('keydown', function (e) {
        var all = Array.prototype.slice.call(buttons)
        var at = all.indexOf(this)
        var next = e.key === 'ArrowRight' ? all[(at + 1) % all.length] : e.key === 'ArrowLeft' ? all[(at - 1 + all.length) % all.length] : null
        if (!next) return
        e.preventDefault()
        select(next)
        next.focus()
      })
    }
  }

  heroArt()
  tabs()
})()
