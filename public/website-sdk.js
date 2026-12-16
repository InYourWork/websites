/* Standalone site; only layout messages go to the parent. */
(() => {
  const parameters = new URLSearchParams(location.hash.slice(1))
  const channel = parameters.get('iyw-preview')
  if (!channel || parent === window) return
  const siteRoot = document.currentScript?.src ? new URL('../', document.currentScript.src).pathname : null
  const send = (kind, value) => parent.postMessage({ channel, kind, value }, '*')
  const initialHeight = window.innerHeight
  const originalOverflow = document.documentElement.style.overflow
  let scrolling = false
  let growthCount = 0
  let lastChangeAt = 0
  let pending = false
  let lastHeight = -1
  const measure = () => {
    pending = false
    if (!document.body || scrolling) return
    const range = document.createRange()
    range.selectNodeContents(document.body)
    const height = Math.ceil(Math.max(document.body.getBoundingClientRect().bottom + (parseFloat(getComputedStyle(document.body).marginBottom) || 0),
      range.getBoundingClientRect().bottom,
      document.body.scrollHeight > document.documentElement.clientHeight ? document.body.scrollHeight : 0) + scrollY)
    if (height === lastHeight) return
    const now = Date.now()
    // Only repeated growth after frame resizes counts as feedback; stable or slower content updates expand normally.
    // Detect repeated growth following frame resizes, not ordinary content updates.
    growthCount = height > lastHeight && lastHeight > 0 && Math.abs(window.innerHeight - lastHeight) <= 1
      && now - lastChangeAt < 1000 ? growthCount + 1 : 0
    lastChangeAt = now
    if (growthCount >= 6 || height > 100_000) {
      scrolling = true
      document.documentElement.style.overflow = originalOverflow
      send('overflow', initialHeight)
      return
    }
    lastHeight = height
    send('resize', height)
  }
  const schedule = () => { if (!pending) { pending = true; requestAnimationFrame(measure) } }
  const ready = () => {
    document.documentElement.style.overflow = 'hidden'
    new ResizeObserver(schedule).observe(document.body)
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true })
    document.fonts?.ready.then(schedule)
    schedule()
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready)
  else ready()
  addEventListener('load', schedule, true)
  addEventListener('resize', schedule)
  document.addEventListener('click', event => {
    const link = event.target instanceof Element ? event.target.closest('a') : null
    const href = link?.getAttribute('href')
    if (!href) return
    if (!href.startsWith('#')) {
      try {
        const target = new URL(href, location.href)
        if (siteRoot && target.origin === location.origin && target.pathname.startsWith(siteRoot) && /\.html$/.test(target.pathname) && !link.target) {
          target.hash = new URLSearchParams({ 'iyw-preview': channel }).toString()
          event.preventDefault(); location.assign(target.href)
        }
      } catch { /* Ignore invalid links. */ }
      return
    }
    if (scrolling) return
    try {
      const target = document.getElementById(decodeURIComponent(href.slice(1)))
      if (target) { event.preventDefault(); send('scroll', Math.max(0, target.getBoundingClientRect().top + scrollY)) }
    } catch { /* Ignore invalid anchors. */ }
  })
})()
