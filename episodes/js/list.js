fetch('episodes.json')
  .then(res => res.json())
  .then(episodes => {
    const grid = document.getElementById('episodes-grid');

    episodes.forEach((ep, index) => {
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = `
        <img class="card-img" src="${ep.image}" alt="${ep.title}" onerror="this.src='images/placeholder.jpg'">
        <div class="card-body">
          <h3 class="card-title">${ep.title}</h3>
          <p class="card-id">رقم الحلقة: ${ep.id}</p>
          <a class="btn" href="episode.html?id=${ep.id}">انتقل إلى الحلقة</a>
        </div>
      `;
      grid.appendChild(card);

      // مراقب الظهور (انيميشن عند التمرير)
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            card.classList.add('is-visible');
          } else {
            card.classList.remove('is-visible');
          }
        });
      }, { threshold: 0.3 });

      observer.observe(card);
    });
  })
  .catch(err => console.error('فشل تحميل episodes.json', err));
const navbarToggle = document.querySelector('.navbar-toggle');
const navbarMenu = document.querySelector('.navbar-menu');


navbarToggle.addEventListener('click',() => {
    navbarToggle.classList.toggle('active');
    navbarMenu.classList.toggle('active');


});