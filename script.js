let angle = 0; // starting angle
const line = document.getElementById('line');

// continuously rotate every 20ms
setInterval(() => {
  angle += 2; // increase by 2 degrees
  line.style.transform = `rotate(${angle}deg)`; // apply rotation
}, 20);
