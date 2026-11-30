// ===== Navbar =====
var header = document.querySelector('header');
var nav = document.querySelector('.nav');
var burger = document.querySelector('.burger');
var menu = document.getElementById('menu');

// mobile menu open/close
burger.addEventListener('click', function () {
  var isOpen = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', isOpen);
});

// menu band karo jab link click ho
menu.addEventListener('click', function (e) {
  if (e.target.closest('a')) {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }
});

// scroll par: navbar ka style, progress line, active link
var links = menu.querySelectorAll('a[href^="#"]:not(.resume)');

function onScroll() {
  var y = window.scrollY;

  if (y > 20) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  nav.style.setProperty('--p', Math.min(y / maxScroll, 1));

  var current = 0;
  for (var i = 0; i < links.length; i++) {
    var section = document.querySelector(links[i].getAttribute('href'));
    if (section.offsetTop <= y + 140) current = i;
  }
  if (window.innerHeight + y >= document.body.scrollHeight - 4) current = links.length - 1;

  for (var j = 0; j < links.length; j++) {
    links[j].classList.toggle('active', j === current);
  }
}
window.addEventListener('scroll', onScroll);
window.addEventListener('resize', onScroll);
onScroll();


// ===== Project image sliders =====
var sliders = document.querySelectorAll('.slider');
var noMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

sliders.forEach(function (slider) {
  var track = slider.querySelector('.track');
  var images = slider.querySelectorAll('.slide');
  var dotsBox = slider.querySelector('.dots');
  var current = 0;
  var timer = null;
  var touchStart = null;

  // image na mile to hide kar do (gradient dikhega)
  images.forEach(function (img) {
    img.addEventListener('error', function () { img.classList.add('missing'); });
  });

  // dots banao
  var dots = [];
  images.forEach(function (img, i) {
    var dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', 'Show image ' + (i + 1));
    dot.addEventListener('click', function () { showSlide(i); restart(); });
    dotsBox.appendChild(dot);
    dots.push(dot);
  });

  function showSlide(n) {
    current = (n + images.length) % images.length;
    track.style.transform = 'translateX(-' + (current * 100) + '%)';
    dots.forEach(function (d, i) { d.classList.toggle('on', i === current); });
  }

  function start() {
    if (noMotion || timer) return;
    timer = setInterval(function () { showSlide(current + 1); }, 4000);
  }
  function stop() { clearInterval(timer); timer = null; }
  function restart() { stop(); start(); }

  slider.querySelector('.prev').addEventListener('click', function () { showSlide(current - 1); restart(); });
  slider.querySelector('.next').addEventListener('click', function () { showSlide(current + 1); restart(); });

  // hover karne par ruk jaye
  slider.addEventListener('mouseenter', stop);
  slider.addEventListener('mouseleave', start);

  // mobile swipe
  slider.addEventListener('touchstart', function (e) { touchStart = e.touches[0].clientX; stop(); });
  slider.addEventListener('touchend', function (e) {
    var diff = e.changedTouches[0].clientX - touchStart;
    if (diff < -40) showSlide(current + 1);
    if (diff > 40) showSlide(current - 1);
    start();
  });

  showSlide(0);
  start();
});


// ===== Profile photo: photo na mile to GK initials dikhenge =====
var photo = document.querySelector('.photo img');
photo.addEventListener('error', function () { photo.classList.add('missing'); });


// ===== Footer year =====
document.getElementById('year').textContent = '© ' + new Date().getFullYear() + ' Gagan Kumar. All rights reserved.';
