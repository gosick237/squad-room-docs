// 사이드바: 지금 쪽 아래에 그 쪽의 절(h2) 목록을 달고, 좁은 화면에서 여닫는다. JS가 없어도 쪽 목록은 보인다
const side = document.getElementById('side')
const here = side.querySelector('a[aria-current="page"]')
const heads = [...document.querySelectorAll('main h2[id]')]

if (here && heads.length) {
  const ol = document.createElement('ol')
  const links = new Map()
  for (const h of heads) {
    const a = document.createElement('a')
    a.href = '#' + h.id
    const t = h.cloneNode(true)
    t.querySelectorAll('.tag').forEach(x => x.remove()) // "지금 됨" 같은 표시는 목차에 안 넣음
    a.textContent = t.textContent.trim()
    const li = document.createElement('li')
    li.append(a)
    ol.append(li)
    links.set(h.id, a)
  }
  here.after(ol)
  // 읽고 있는 절을 표시(화면 위쪽 30%에 들어온 제목)
  const io = new IntersectionObserver(es => {
    for (const e of es) if (e.isIntersecting) {
      for (const a of links.values()) a.removeAttribute('aria-current')
      links.get(e.target.id).setAttribute('aria-current', 'location')
    }
  }, { rootMargin: '0px 0px -70% 0px' })
  heads.forEach(h => io.observe(h))
}

const btn = document.querySelector('.menu')
const setOpen = open => { document.body.classList.toggle('side-open', open); btn.setAttribute('aria-expanded', open) }
btn.addEventListener('click', () => setOpen(!document.body.classList.contains('side-open')))
side.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false) })
document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false) })
