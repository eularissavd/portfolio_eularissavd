/* ================= FILTRO PROJETOS ================= */

const botoes = document.querySelectorAll('.filtros button');
const projetos = document.querySelectorAll('.project-card');

if (botoes.length > 0 && projetos.length > 0) {
  botoes.forEach(botao => {
    botao.addEventListener('click', () => {
      const filtro = botao.getAttribute('data-filtro');
      // ativa botão
      botoes.forEach(b => b.classList.remove('active'));
      botao.classList.add('active');
      projetos.forEach(projeto => {
        const categoria = projeto.getAttribute('data-categoria');
        if (filtro === 'todos' || filtro === categoria) {
          projeto.style.display = 'block'; 
        } else {
          projeto.style.display = 'none';
        }
      });
    });
  });
}
/* ================= FILTRO VIA URL ================= */
const urlParams = new URLSearchParams(window.location.search);
const filtroURL = urlParams.get('filtro');
if (filtroURL && projetos.length > 0) {
  projetos.forEach(projeto => {
    const categoria = projeto.getAttribute('data-categoria');
    if (filtroURL === 'todos' || filtroURL === categoria) {
      projeto.style.display = 'block';
    } else {
      projeto.style.display = 'none';
    }
  });
}
/* ================= CAROUSEL ================= */
const carouselImages = document.querySelectorAll('.carousel img');
let currentIndex = 0;
if (carouselImages.length > 0) {
  setInterval(() => {
    carouselImages[currentIndex].classList.remove('active');
    currentIndex = (currentIndex + 1) % carouselImages.length;
    carouselImages[currentIndex].classList.add('active');
  }, 3000);
}
/* ================= TABS ================= */
const tabs = document.querySelectorAll('.tab');
const tabContents = document.querySelectorAll('.tab-content');
if (tabs.length > 0 && tabContents.length > 0) {
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      tabContents.forEach(tc => {
        tc.classList.remove('active');
      });
      const activeContent = document.getElementById(tab.dataset.tab);
      if (activeContent) {
        activeContent.classList.add('active');
      }
    });
  });
}