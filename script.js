const reveals = document.querySelectorAll('.reveal');
const introText = document.getElementById('introText');
const introOverlay = document.getElementById('introOverlay');
const hoverTip = document.getElementById('hoverTip');
const discoverySpans = document.querySelectorAll('.discovery');
const navLinks = document.querySelectorAll('.nav-link');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

reveals.forEach((section) => revealObserver.observe(section));

const introLines = ['Studying...', 'Surviving Exams...', 'Building Better Students.'];
let introIndex = 0;
let introCharIndex = 0;
let introDeleting = false;
let introActive = true;

function typeIntro() {
  if (!introActive) {
    return;
  }

  const currentLine = introLines[introIndex];
  if (!introDeleting) {
    introText.textContent = currentLine.slice(0, introCharIndex + 1);
    introCharIndex += 1;
    if (introCharIndex === currentLine.length) {
      introDeleting = true;
      window.setTimeout(typeIntro, 700);
      return;
    }
  } else {
    introText.textContent = currentLine.slice(0, introCharIndex - 1);
    introCharIndex -= 1;
    if (introCharIndex === 0) {
      introDeleting = false;
      introIndex += 1;
      if (introIndex === introLines.length) {
        introActive = false;
        introOverlay.classList.add('is-hidden');
        return;
      }
    }
  }

  const nextDelay = introDeleting ? 32 : 70;
  window.setTimeout(typeIntro, nextDelay);
}

window.setTimeout(() => {
  introOverlay.style.pointerEvents = 'none';
  typeIntro();
}, 180);

discoverySpans.forEach((span) => {
  span.addEventListener('mouseenter', (event) => {
    hoverTip.textContent = span.dataset.tip;
    hoverTip.classList.add('is-visible');
    hoverTip.style.left = `${event.clientX + 12}px`;
    hoverTip.style.top = `${event.clientY + 12}px`;
  });

  span.addEventListener('mousemove', (event) => {
    hoverTip.style.left = `${event.clientX + 12}px`;
    hoverTip.style.top = `${event.clientY + 12}px`;
  });

  span.addEventListener('mouseleave', () => {
    hoverTip.classList.remove('is-visible');
  });
});

navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const targetId = link.getAttribute('data-target');
    const target = document.getElementById(targetId);
    if (!target) {
      return;
    }
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    document.body.classList.add('nav-shift');
    window.setTimeout(() => document.body.classList.remove('nav-shift'), 600);
  });
});

const pathSurface = document.getElementById('pathSurface');
const pathProgress = document.getElementById('pathProgress');
const pathMarker = document.getElementById('pathMarker');
const pathPill = document.getElementById('pathPill');
const pathHeading = document.getElementById('pathHeading');
const pathText = document.getElementById('pathText');
const pathStatus = document.getElementById('pathStatus');
const xpPop = document.getElementById('xpPop');

const pathSteps = [
  {
    pill: '01 / Trace the route',
    heading: 'Sketch the rhythm of your study day',
    text: 'Drag across the line to reveal how a calm study system unfolds.',
    badges: ['Touch or drag', 'Notebook flow'],
  },
  {
    pill: '02 / Build momentum',
    heading: 'Build momentum without noise',
    text: 'The path becomes clearer as each stage arrives and narrows your attention.',
    badges: ['Focus grows', 'Quiet pace'],
  },
  {
    pill: '03 / Shape depth',
    heading: 'Shape depth through repetition',
    text: 'The more clearly you trace the route, the more the system feels natural.',
    badges: ['Stable recall', 'Careful rhythm'],
  },
  {
    pill: '04 / Finish with clarity',
    heading: 'Finish with clarity and calm',
    text: 'What begins as a line becomes a structure you can return to again and again.',
    badges: ['Ready to begin', 'Study desk'],
  },
];

let isDrawing = false;
let currentPathPercent = 8;

function showXp(message) {
  xpPop.textContent = message;
  xpPop.classList.remove('is-visible');
  void xpPop.offsetWidth;
  xpPop.classList.add('is-visible');
  window.clearTimeout(showXp.timeoutId);
  showXp.timeoutId = window.setTimeout(() => xpPop.classList.remove('is-visible'), 650);
}

function updatePath(percent, fromInteraction = false) {
  const safePercent = Math.max(0, Math.min(100, percent));
  currentPathPercent = safePercent;
  const stepIndex = Math.min(pathSteps.length - 1, Math.round((safePercent / 100) * (pathSteps.length - 1)));

  pathProgress.style.width = `${safePercent}%`;
  pathMarker.style.left = `${safePercent}%`;
  pathPill.textContent = pathSteps[stepIndex].pill;
  pathHeading.textContent = pathSteps[stepIndex].heading;
  pathText.textContent = pathSteps[stepIndex].text;
  pathStatus.innerHTML = `
    <span class="focus-badge">${pathSteps[stepIndex].badges[0]}</span>
    <span class="focus-badge">${pathSteps[stepIndex].badges[1]}</span>
  `;

  if (fromInteraction) {
    if (navigator.vibrate) {
      navigator.vibrate(8);
    }
    showXp('+5 Curiosity XP');
  }
}

function setFromClientX(clientX) {
  const rect = pathSurface.getBoundingClientRect();
  const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
  updatePath(ratio * 100, true);
}

pathSurface.addEventListener('pointerdown', (event) => {
  event.preventDefault();
  isDrawing = true;
  pathSurface.setPointerCapture(event.pointerId);
  setFromClientX(event.clientX);
});

pathSurface.addEventListener('pointermove', (event) => {
  if (!isDrawing) {
    return;
  }
  setFromClientX(event.clientX);
});

pathSurface.addEventListener('pointerup', () => {
  isDrawing = false;
});

pathSurface.addEventListener('pointercancel', () => {
  isDrawing = false;
});

window.addEventListener('resize', () => {
  updatePath(currentPathPercent);
});

updatePath(8);

const styleOptions = Array.from(document.querySelectorAll('.style-option'));
const styleTitle = document.getElementById('styleTitle');
const styleText = document.getElementById('styleText');

const styleContent = {
  marks: {
    title: 'A calm, test-ready structure',
    text: 'Your routine is shaped around visible progress, steady recall, and less friction.',
  },
  revision: {
    title: 'A tighter revision rhythm',
    text: 'You will move quickly through the material while keeping the high-value ideas in view.',
  },
  stress: {
    title: 'A gentler pace for better focus',
    text: 'The experience stays steady, supportive, and clear when pressure starts to build.',
  },
  consistency: {
    title: 'A daily habit that lasts',
    text: 'The plan is built around repeatable practice so momentum feels natural rather than forced.',
  },
};

styleOptions.forEach((button) => {
  button.addEventListener('click', () => {
    styleOptions.forEach((item) => item.classList.remove('is-active'));
    button.classList.add('is-active');
    const styleKey = button.getAttribute('data-style');
    const content = styleContent[styleKey];
    styleTitle.textContent = content.title;
    styleText.textContent = content.text;
    showXp('+3 Explorer XP');
  });
});
