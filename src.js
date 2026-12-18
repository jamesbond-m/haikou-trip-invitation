const links = [...document.querySelectorAll('nav a')];
links.forEach(link => link.addEventListener('click', event => {
  const target = document.querySelector(link.getAttribute('href'));
  if (!target) return;
  event.preventDefault();
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}));

const toast = document.getElementById('toast');
document.getElementById('share').addEventListener('click', async () => {
  const text = '海口·椰风与星光｜2026.12.18—21，四天三晚的 candyjar 海岛行程：西海岸椰林海滩、骑楼琼剧、星岛码头海南海鲜、免税城与星光大赏。';
  try {
    await navigator.clipboard.writeText(`${text} ${location.href}`);
    toast.textContent = '行程邀请已复制，转发给 candyjar 吧';
  } catch {
    toast.textContent = text;
  }
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2600);
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.08 });
document.querySelectorAll('.day-section, .feature-section, .mall-gallery, .critical, .intro').forEach(section => {
  section.classList.add('reveal');
  revealObserver.observe(section);
});
