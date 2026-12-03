const themeButton = document.querySelector('#theme');
themeButton.hidden = false;
themeButton.addEventListener('click', () => {
  const dark = document.documentElement.classList.toggle('dark');
  themeButton.textContent = dark ? 'Светлая тема' : 'Тёмная тема';
});
