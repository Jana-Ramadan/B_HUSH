const openMenuBtn = document.getElementById('openMenuBtn');
const closeMenuBtn = document.getElementById('closeMenuBtn');
const sideMenu = document.getElementById('sideMenu_mobile');
const overlay = document.getElementById('overlay_mobile');

openMenuBtn.addEventListener('click', () => {
  sideMenu.style.width = '300px';
  overlay.style.display = 'block';

  const menuLi = document.querySelector('#sideMenu_mobile .dropdown_mobile');
  if (menuLi) {
    menuLi.classList.add('open'); // هنا هيفتح المحتوى
  }
});

closeMenuBtn.addEventListener('click', () => {
  sideMenu.style.width = '0';
  overlay.style.display = 'none';
});

overlay.addEventListener('click', () => {
  sideMenu.style.width = '0';
  overlay.style.display = 'none';
});
