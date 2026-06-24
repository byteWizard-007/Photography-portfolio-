// GSAP Animations Setup

document.addEventListener('DOMContentLoaded', () => {
  // Ensure GSAP is loaded
  if (typeof gsap === 'undefined') return;
  
  gsap.registerPlugin(ScrollTrigger);

  // Initial Loader Reveal
  const loader = document.querySelector('.loader-wrapper');
  if (loader) {
    gsap.to(loader, {
      yPercent: -100,
      duration: 1.2,
      ease: 'power4.inOut',
      delay: 0.5
    });
  }

  // Hero Section Animations
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) {
    // Simple split text effect simulation
    const text = heroTitle.textContent;
    heroTitle.innerHTML = '';
    text.split('').forEach(char => {
      const span = document.createElement('span');
      span.textContent = char === ' ' ? '\u00A0' : char;
      span.style.display = 'inline-block';
      heroTitle.appendChild(span);
    });

    gsap.from('.hero-title span', {
      y: 100,
      opacity: 0,
      stagger: 0.05,
      duration: 1,
      ease: 'back.out(1.7)',
      delay: 1.5
    });
    
    gsap.from('.hero-subtitle', {
      y: 30,
      opacity: 0,
      duration: 1,
      delay: 2.2
    });
  }

  // Scroll Reveal Animations
  const revealElements = document.querySelectorAll('.scroll-reveal');
  revealElements.forEach(el => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      },
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });
  });

  // Parallax Images
  const parallaxImages = document.querySelectorAll('.parallax-img');
  parallaxImages.forEach(img => {
    gsap.to(img, {
      scrollTrigger: {
        trigger: img.parentElement,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      },
      y: 100,
      ease: 'none'
    });
  });
});
