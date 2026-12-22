const card = document.getElementById('card');
const colors = ['#bfdbfe', '#bbf7d0', '#fecaca', '#ffffff'];
let i = 0;
document.getElementById('btn').addEventListener('click', () => {
  card.style.backgroundColor = colors[i];
  i = (i + 1) % colors.length;
});
