const cardsContainer = document.getElementById('cards-container');
const filterButtons = document.querySelectorAll('.filter button');

const programs = [
  { id: 1, title: "Frontend Development", description: "Learn HTML, CSS, JS", category: "Web" },
  { id: 2, title: "Backend Development", description: "Learn Node.js & MongoDB", category: "Web" },
  { id: 3, title: "Data Science", description: "Learn Python & ML", category: "AI" },
  { id: 4, title: "UI/UX Design", description: "Learn Figma & Prototyping", category: "Design" }
];

function renderCards(data) {
  cardsContainer.innerHTML = '';
  data.forEach(item => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      <span>Category: ${item.category}</span>
    `;
    cardsContainer.appendChild(card);
  });
}

renderCards(programs);

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const category = btn.getAttribute('data-category');
    if (category === 'All') renderCards(programs);
    else renderCards(programs.filter(p => p.category === category));
  });
});

document.getElementById('learnMoreBtn').addEventListener('click', () => {
  document.querySelector('.cards-section').scrollIntoView({ behavior: 'smooth' });
});