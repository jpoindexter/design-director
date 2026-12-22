const params = new URLSearchParams(location.search)
let view = ['log', 'edit'].includes(params.get('view')) ? params.get('view') : 'compare'
let early = params.has('early') && view === 'compare'
document.body.dataset.view = view
const el = id => document.getElementById(id)
const source = {care: 'Machine wash cold', price: 128}
const suggestion = {care: 'Hand wash cold', price: 148}
let keepPrice = false
let draft = null

const tabs = document.querySelectorAll('nav a')
function selectLayout(name) {
  view = name
  early = false
  document.body.dataset.view = name
  refresh()
  document.querySelector('h1').focus()
  window.scrollTo(0, 0)
}
for (const tab of tabs) {
  tab.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    selectLayout(new URL(tab.href).searchParams.get('view'))
  })
}

function display(mode) {
  const resolved = keepPrice || Boolean(draft)
  const price = resolved ? source.price : suggestion.price
  const lines = [
    {key:'Care', who:'Copy editor', old:source.care, value:suggestion.care, time:'09:42'},
    {key:'Price', who:resolved && mode !== 'log' ? 'Kept by you' : 'Merchandiser', old:'€'+source.price, value:'€'+(mode==='log'?suggestion.price:price), time:'09:44'}
  ]
  if (mode === 'log') {
    return '<h2>Activity</h2>' + lines.map(l => `
      <div class="event">
        <div class="rowtop"><strong>${l.who}</strong><small>${l.time}</small></div>
        <p>${l.key} · ${l.old} → ${l.value}</p>
      </div>`).join('') + (resolved ? '<div class="event"><strong>Your decision</strong><p>Keep €128 and change only the care instructions.</p></div>' : '')
  }
  if (mode === 'edit') {
    return '<h2>Draft preview</h2>' + lines.map(l => `
      <div class="edit">
        <div class="rowtop"><strong>${l.key}</strong><small>${l.who}</small></div>
        <span class="value">${l.value}</span>
        <small>Live · ${l.old}</small>
      </div>`).join('')
  }
  return `<h2>${draft ? 'Saved draft' : 'Proposed changes'}</h2>
    <table aria-label="Compare catalogue values">
      <thead><tr><th>Field</th><th>Live</th><th>Draft</th></tr></thead>
      <tbody>${lines.map(l => `
        <tr class="${!early && !resolved && l.key === 'Price' ? 'conflict' : ''}"><th scope="row">${l.key}<small>${l.who}</small></th>
          <td>${l.old}</td><td>${l.value}</td>
        </tr>`).join('')}</tbody>
    </table>`
}

function refresh(focusId) {
  for (const tab of tabs) {
    if (tab.getAttribute('href') === '?view=' + view) tab.setAttribute('aria-current', 'page')
    else tab.removeAttribute('aria-current')
  }
  el('proposal').innerHTML = display(view)
  const buttons = el('actions')
  const outcome = el('outcome')
  if (draft) {
    outcome.innerHTML = '<strong class="good">Draft saved locally.</strong><p class="note">The live listing is unchanged.</p>'
    buttons.innerHTML = '<button id="undo">Undo save</button>'
    el('undo').onclick = () => { draft = null; refresh('save') }
  } else {
    outcome.innerHTML = keepPrice ?
      '<strong class="good">Ready to save the care edit.</strong>' :
      early ? '<strong>One change needs a decision.</strong>' :
      `<strong class="warn notice">Price exceeds the brief by €${suggestion.price - source.price}.</strong>`
    outcome.innerHTML += '<p class="note">Only the draft will change. Nothing will be published.</p>'
    buttons.innerHTML = `
      <button id="resolve" class="${!early && !keepPrice ? 'decision' : ''}">${keepPrice ? 'Review price again' : 'Keep €128'}</button>
      <button id="save" class="primary" ${keepPrice ? '' : 'disabled'}>Save draft</button>`
    el('resolve').onclick = () => { keepPrice = !keepPrice; refresh(keepPrice ? 'save' : 'resolve') }
    el('save').onclick = () => {
      if (!keepPrice || draft) return
      draft = {care:suggestion.care, price:source.price}
      refresh('undo')
    }
  }
  const record = value => value ? value.care + ' · €' + value.price : 'No draft saved'
  el('records').innerHTML = '<dt>Live</dt><dd>' + record(source) +
    '</dd><dt>Draft</dt><dd>' + record(draft) + '</dd>'
  if (focusId) el(focusId).focus()
}
const details = document.querySelector('details')
details.addEventListener('toggle', () => {
  if (details.open) details.scrollIntoView({block: 'nearest'})
})
el('restart').onclick = () => {
  keepPrice = false
  draft = null
  details.open = false
  refresh()
}
refresh()
