// The headline already says who I am, so the name joins the menu once the home section has gone by.
const root = document.documentElement;
new IntersectionObserver(([hero]) => root.classList.toggle("at-home", hero.isIntersecting), {
  // The 1px keeps the Work link, which lands exactly where the home section ends, from counting as home.
  rootMargin: "-1px 0px -60%",
}).observe(document.querySelector(".hero"));
