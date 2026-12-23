const $ = id => document.getElementById(id);

$('menu').onclick = () => $('menu').setAttribute('aria-expanded', $('nav').classList.toggle('open'));
$('nav').onclick = () => $('nav').classList.remove('open');

// Terminal typing
const text = `$ whoami
Malini, CSE undergraduate

$ cat interests.txt
Full Stack Development
Data Structures and Algorithms

$ cat status.txt
Learning and ready to build`;
let n = 0;
(function type() {
  $('term').textContent = text.slice(0, ++n);
  if (n < text.length) setTimeout(type, 35);
})();

// Scroll reveal
const observer = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) e.target.classList.add('show');
}));
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Contact form opens the visitor's email app
$('form').onsubmit = e => {
  e.preventDefault();
  const subject = encodeURIComponent(`Portfolio message from ${$('name').value}`);
  const body = encodeURIComponent($('message').value);
  location.href = `mailto:malinimuthamilselvan2917@gmail.com?subject=${subject}&body=${body}`;
};
