const wrapper = document.getElementById('imageWrapper');
const totalImages = wrapper.children.length;
let index = 0;

const imageWidth = 160; // 150 + margin (10px)
const visibleCount = 5;

function moveSlide(step) {
  index += step;
  if (index < 0) index = 0;
  if (index > totalImages - visibleCount) index = totalImages - visibleCount;
  wrapper.style.transform = `translateX(-${index * imageWidth}px)`;
}

// Tự động trượt
setInterval(() => {
  moveSlide(1);
  if (index >= totalImages - visibleCount) index = -1;
}, 3000);

// Nút điều khiển
document.querySelector('.left-arrow').addEventListener('click', () => moveSlide(-1));
document.querySelector('.right-arrow').addEventListener('click', () => moveSlide(1));
