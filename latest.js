// Preenche versão, tamanho, link direto e SHA-256 com a última Release do GitHub (o próprio GitHub calcula o SHA-256).
// Se a consulta falhar, a página continua com o link para a página de versões e sem os detalhes.
;(function () {
  var API = 'https://api.github.com/repos/laracmiranda/Lumi_APP/releases/latest'
  var RELEASES = 'https://github.com/laracmiranda/Lumi_APP/releases/download/'
  var TAG = /^v\d{1,4}\.\d{1,4}\.\d{1,4}$/
  var FILE = /^Lumi-Setup-\d{1,4}\.\d{1,4}\.\d{1,4}\.exe$/
  var SHA = /^sha256:([0-9a-f]{64})$/

  function setText(selector, text) {
    var nodes = document.querySelectorAll(selector)
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = text
  }

  function show(selector) {
    var nodes = document.querySelectorAll(selector)
    for (var i = 0; i < nodes.length; i++) nodes[i].hidden = false
  }

  function mb(bytes) {
    return Math.round(bytes / 1e6) + ' MB'
  }

  fetch(API, { headers: { Accept: 'application/vnd.github+json' } })
    .then(function (res) {
      return res.ok ? res.json() : null
    })
    .then(function (release) {
      if (!release || !TAG.test(release.tag_name || '')) return
      var asset = (release.assets || []).filter(function (a) {
        return FILE.test(a.name || '')
      })[0]
      if (!asset) return
      // O link é montado aqui, só com nome e versão validados: nunca um endereço vindo da resposta.
      var href = RELEASES + release.tag_name + '/' + asset.name
      var links = document.querySelectorAll('[data-download]')
      for (var i = 0; i < links.length; i++) links[i].setAttribute('href', href)
      setText('[data-version]', release.tag_name.slice(1))
      setText('[data-filename]', asset.name)
      setText('[data-size]', asset.size > 0 ? mb(asset.size) : '')
      show('[data-version-line]')
      var sha = SHA.exec(asset.digest || '')
      if (sha) {
        setText('[data-sha]', sha[1])
        show('[data-sha-block]')
      }
    })
    .catch(function () {
      /* sem internet, limite da API ou ainda sem versão publicada: fica o link para a página de versões */
    })
})()
