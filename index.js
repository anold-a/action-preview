const btn = document.getElementById('shareBtn');
const text = document.getElementById('share-details');

btn.addEventListener('click', () => {
  const isActive = text.classList.toggle('active');  
  btn.classList.toggle('active', isActive);
  btn.setAttribute('aria-expanded', isActive);
});