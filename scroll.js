/*
  scroll.js — Scroll-Reveal with IntersectionObserver
  ──────────────────────────────────────────────────────
  Single responsibility: watch .reveal elements and make them
  visible when they scroll into the viewport.

  WHY IntersectionObserver (instead of listening to the scroll event)?
  Listening to 'scroll' fires hundreds of times per second, which is
  expensive. IntersectionObserver is built into the browser and only
  fires when an element actually enters or leaves the viewport —
  much more efficient.
*/

// Select every element marked for scroll-reveal
const revealElements = document.querySelectorAll('.reveal');

/*
  new IntersectionObserver(callback, options)
  The callback receives an array of "entries" — one per observed element.
  Each entry describes whether that element is currently intersecting
  (i.e. visible inside the viewport or a given root).
*/
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {

    // Only act when the element has entered the viewport
    if (!entry.isIntersecting) return;

    /*
      Staggered delay: if multiple .reveal elements share the same
      parent (e.g. a grid of project cards), each one gets a slightly
      later delay based on its position among siblings.
      This creates a cascading "wave" entrance instead of
      everything appearing at once.
    */
    const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
    const index    = siblings.indexOf(entry.target);

    // Each sibling is delayed 80ms more than the previous one
    entry.target.style.transitionDelay = `${index * 0.08}s`;

    // Adding .visible triggers the CSS transition defined in animations.css
    entry.target.classList.add('visible');

    /*
      unobserve stops watching this element once it's been revealed.
      No need to keep checking it — it only needs to animate once.
    */
    observer.unobserve(entry.target);
  });
}, {
  // threshold: 0.12 means the callback fires when 12% of the element
  // is visible. Triggering too early (0) feels abrupt;
  // too late (0.5) means users might miss the animation entirely.
  threshold: 0.12
});

// Register every .reveal element with the observer
revealElements.forEach(el => observer.observe(el));
