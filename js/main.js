console.log("JavaScript is successfully connected!");

var images = []
images.push(document.querySelector('.mockups-icon'));
images.push(document.querySelector('.iphone-mockup-icon'));
images.push(document.querySelector('.places-icon'));
images.push(document.querySelector('.anketa-icon'));
images.push(document.querySelector('.arrow-icon'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

images.forEach(img => observer.observe(img));