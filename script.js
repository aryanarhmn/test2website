const quotes = [
  { text: "The mountains are calling and I must go.", author: "John Muir" },
  { text: "It's not the mountain we conquer, but ourselves.", author: "Edmund Hillary" },
  { text: "Mountains are the beginning and the end of all natural scenery.", author: "John Ruskin" },
  { text: "You are not in the mountains. The mountains are in you.", author: "John Muir" },
  { text: "Climb the mountain so you can see the world, not so the world can see you.", author: "David McCullough Jr." },
  { text: "The summit is what drives us, but the climb itself is what matters.", author: "Conrad Anker" },
  { text: "Every mountain top is within reach if you just keep climbing.", author: "Barry Finlay" },
  { text: "Mountains teach that not everything in this world can be rationally explained.", author: "Aleksander Lwow" },
];

let current = 0;

function nextQuote() {
  const qt = document.getElementById('quote-text');
  const qa = document.getElementById('quote-author');

  qt.style.opacity = 0;
  qa.style.opacity = 0;

  setTimeout(() => {
    current = (current + 1) % quotes.length;
    qt.textContent = quotes[current].text;
    qa.textContent = '— ' + quotes[current].author;
    qt.style.opacity = 1;
    qa.style.opacity = 1;
  }, 350);
}

// Animate bars on scroll into view
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.peak-bar').forEach((bar, i) => {
        bar.style.animationDelay = `${i * 0.12}s`;
      });
    }
  });
}, { threshold: 0.3 });

const peaksSection = document.querySelector('.peaks-section');
if (peaksSection) observer.observe(peaksSection);
