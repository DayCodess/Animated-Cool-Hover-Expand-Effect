const leftBtn = document.querySelector('.left-btn');
const rightBtn = document.querySelector('.right-btn');
const panels = document.querySelectorAll('.panel');
const viewBtns = document.querySelectorAll('.view-btn');

let currentIndex = 0; // 0 = first left+right pair

function updatePanels(index) {
  panels.forEach((panel, i) => {
    if (i === index || i === index + 1) {
      panel.style.transform = 'translateX(0)';
      panel.style.opacity = 1;
      panel.style.zIndex = 2;
      panel.style.width = '50vw';
      panel.style.left = (panel.classList.contains('left-panel')) ? '0' : '50%';
      panel.classList.remove('expanded');
    } else {
      panel.style.transform = 'translateX(100%)';
      panel.style.opacity = 0;
      panel.style.zIndex = 1;
    }
  });
}

// Initial panels
updatePanels(currentIndex);

// Navigation
leftBtn.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex -= 2;
    updatePanels(currentIndex);
  }
});
rightBtn.addEventListener('click', () => {
  if (currentIndex < panels.length - 2) {
    currentIndex += 2;
    updatePanels(currentIndex);
  }
});

// Scroll navigation
window.addEventListener('wheel', (e) => {
  if (e.deltaY > 0) rightBtn.click();
  else leftBtn.click();
});

// View button expand/collapse
viewBtns.forEach((btn, idx) => {
  btn.addEventListener('click', () => {
    const panel = panels[idx];
    const pairIdx = (idx % 2 === 0) ? idx : idx - 1;
    const leftPanel = panels[pairIdx];
    const rightPanel = panels[pairIdx + 1];

    if (!panel.classList.contains('expanded')) {
      panel.classList.add('expanded');
      panel.style.transition = 'all 0.8s ease';
      panel.style.width = '100vw';
      panel.style.left = '0';

      if (panel.classList.contains('left-panel')) {
        rightPanel.style.width = '0';
        rightPanel.style.left = '100%';
      } else {
        leftPanel.style.width = '0';
        leftPanel.style.left = '-100%';
      }
    } else {
      panel.classList.remove('expanded');
      leftPanel.style.width = '50vw';
      leftPanel.style.left = '0';
      rightPanel.style.width = '50vw';
      rightPanel.style.left = '50%';
    }
  });
});
