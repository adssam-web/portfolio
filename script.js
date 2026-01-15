const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('nav ul');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('open');
});

// SEARCH FUNCTIONALITY WITH ICON
const searchBtn = document.getElementById('searchBtn');

searchBtn.addEventListener('click', () => {
  const query = prompt("Search section: Home, About, Deal, Projects, Preservation, Historic, Contact").toLowerCase().trim();

  const sections = {
    'home': 'home',
    'about': 'about',
    'deal of the day': 'deal',
    'deal': 'deal',
    'our project': 'projects',
    'projects': 'projects',
    'preservation': 'preservation',
    'historic house listing': 'historic',
    'historic': 'historic',
    'contact': 'contact'
  };

  if (sections[query]) {
    const section = document.getElementById(sections[query]);
    section.scrollIntoView({ behavior: 'smooth' });
  } else {
    alert('Section not found! Try Home, About, Deal, Projects, Preservation, Historic, or Contact.');
  }
});
