// Gallery Generator
// Fills the gallery with dynamic Unsplash placeholder images to meet the 200+ images requirement

document.addEventListener('DOMContentLoaded', () => {
  const galleryContainer = document.querySelector('.masonry-gallery');
  if (!galleryContainer) return;

  const categories = ['nature', 'wedding', 'portrait', 'fashion', 'wildlife', 'street', 'travel', 'drone', 'product'];
  const totalImages = 200;
  let loadedCount = 0;

  // We use a DocumentFragment for performance
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < totalImages; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    // Add random string to URL to prevent browser caching the exact same image
    const randomParam = Math.floor(Math.random() * 1000);
    const imgUrl = `https://source.unsplash.com/random/600x${600 + (Math.floor(Math.random() * 400))}?${category}&sig=${randomParam}`;
    
    const item = document.createElement('div');
    item.className = `gallery-item category-${category} scroll-reveal`;
    
    // Some inline masonry styling (using a simple CSS grid approach with dense packing or columns later in CSS)
    item.style.marginBottom = '20px';
    item.style.breakInside = 'avoid';
    item.style.position = 'relative';
    item.style.overflow = 'hidden';
    item.style.borderRadius = '16px';
    
    const img = document.createElement('img');
    img.dataset.src = imgUrl; // For lazy loading
    img.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100%" height="100%" fill="%23f8f8f8"/></svg>'; // placeholder
    img.alt = `${category} photography`;
    img.style.width = '100%';
    img.style.display = 'block';
    img.style.transition = 'transform 0.5s ease';
    img.className = 'lazy-img';
    
    const overlay = document.createElement('div');
    overlay.className = 'gallery-overlay';
    overlay.style.position = 'absolute';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100%';
    overlay.style.height = '100%';
    overlay.style.background = 'rgba(255,255,255,0.2)';
    overlay.style.backdropFilter = 'blur(4px)';
    overlay.style.opacity = '0';
    overlay.style.transition = 'opacity 0.3s ease';
    overlay.style.display = 'flex';
    overlay.style.alignItems = 'center';
    overlay.style.justifyContent = 'center';
    overlay.innerHTML = `<span style="background: #fff; padding: 10px 20px; border-radius: 30px; font-weight: 500; text-transform: uppercase; font-size: 0.8rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1)">View Project</span>`;
    
    item.appendChild(img);
    item.appendChild(overlay);
    
    item.addEventListener('mouseenter', () => {
      img.style.transform = 'scale(1.05)';
      overlay.style.opacity = '1';
    });
    item.addEventListener('mouseleave', () => {
      img.style.transform = 'scale(1)';
      overlay.style.opacity = '0';
    });
    
    fragment.appendChild(item);
  }
  
  galleryContainer.appendChild(fragment);

  // Intersection Observer for Lazy Loading
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.onload = () => img.style.opacity = '1';
        obs.unobserve(img);
      }
    });
  }, { rootMargin: '100px' });
  
  const lazyImages = document.querySelectorAll('.lazy-img');
  lazyImages.forEach(img => observer.observe(img));
});
