/*
  nav.js — Navigation Scroll Behaviour
  ──────────────────────────────────────
  Single responsibility: add/remove a shadow on the nav
  based on how far the user has scrolled.
*/

// querySelector finds the first element matching a CSS selector.
// We grab the nav so we can toggle a class on it.
const navbar = document.getElementById('navbar');

/*
  The 'scroll' event fires continuously as the user scrolls.
  window.scrollY is the number of pixels scrolled from the top.

  classList.toggle(className, condition):
    - adds the class when condition is true
    - removes it when condition is false
  This is cleaner than if/else with classList.add / classList.remove.

  Once .scrolled is on the element, CSS (nav.css) kicks in
  and applies the box-shadow via the nav.scrolled rule.
*/
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});
