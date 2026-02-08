document.addEventListener("DOMContentLoaded", () => {
  /** ------------------
   *  NAVBAR TOGGLE
   * ------------------ */

  document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");

  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      mobileMenu.classList.toggle("active");
    });
  }
});






  /** ------------------
   *  ANIMATION OBSERVER (general zoom/animate elements)
   * ------------------ */
// Observer for triggering animations
const animateObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate");
      obs.unobserve(entry.target); // animate once
    }
  });
}, { threshold: 0.2 });

// Observe multiple sections
document.querySelectorAll(
  ".headline-about, .about-text, .about-image, .about-author"
).forEach(el => animateObserver.observe(el));


  /** ------------------
   *  STATS COUNTER + SLIDE IN
   * ------------------ */
  const statObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const number = entry.target.querySelector('.stat-number');
        const text = entry.target.querySelector('p');

        if (number) number.style.animation = 'slideInLeft 1s forwards';
        if (text) text.classList.add('typing');

        // counter animation
        // const end = parseInt(number?.getAttribute('data-text') || "0");
        // let count = 0;
        // const interval = setInterval(() => {
        //   if (count < end) {
        //     count++;
        //     number.innerHTML = count + number.querySelector('.suffix').outerHTML;
        //   } else clearInterval(interval);
        // }, 20);

        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.stat-box').forEach(el => statObserver.observe(el));

  /** ------------------
   *  SIMPLE SERVICE TOGGLE (+ / -)
   * ------------------ */
  document.querySelectorAll(".service-toggle").forEach(toggle => {
    toggle.addEventListener("click", () => {
      const item = toggle.closest(".service-item");
      const desc = item.querySelector(".service-desc");

      if (item.classList.contains("active")) {
        desc.style.maxHeight = '0';
        item.classList.remove("active");
        toggle.textContent = "+";
      } else {
        desc.style.maxHeight = desc.scrollHeight + "px";
        item.classList.add("active");
        toggle.textContent = "−";
      }
    });
  });

  /** ------------------
   *  ADVANCED SERVICE TOGGLE (with typing effect)
   * ------------------ */
  const toggles = document.querySelectorAll(".toggle");

  function typeText(element, text, speed = 25) {
    element.textContent = "";
    let i = 0;
    const interval = setInterval(() => {
      element.textContent += text[i];
      i++;
      if (i >= text.length) clearInterval(interval);
    }, speed);
  }

  toggles.forEach(toggle => {
    toggle.addEventListener("click", () => {
      const service = toggle.parentElement;
      const content = service.querySelector(".content");
      const button = service.querySelector(".btn");
      const isHidden = !content.classList.contains("show");

      // Reset all
      document.querySelectorAll(".content").forEach(c => c.classList.remove("show"));
      document.querySelectorAll(".btn").forEach(b => b.classList.remove("show"));
      document.querySelectorAll(".toggle").forEach(t => t.textContent = "+");

      // Open current
      if (isHidden) {
        content.classList.add("show");
        button.classList.add("show");
        toggle.textContent = "-";

        // typing effect
        const paragraphs = content.querySelectorAll("p");
        let delay = 0;
        paragraphs.forEach(p => {
          const text = p.textContent;
          p.textContent = "";
          setTimeout(() => typeText(p, text), delay);
          delay += text.length * 25;
        });
      }
    });
  });

  // Animate service rows staggered
  const services = document.querySelectorAll(".service");
  const serviceObserver = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("show-row"), i * 200);
      }
    });
  }, { threshold: 0.2 });
  services.forEach(service => serviceObserver.observe(service));

  /** ------------------
   *  PORTFOLIO ANIMATIONS
   * ------------------ */
  const title = document.querySelector('.portfolio-title');
  const subtext = document.querySelector('.portfolio-subtext');
  const headerObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('animate');
        headerObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  if (title) headerObserver.observe(title);
  if (subtext) headerObserver.observe(subtext);

  const items = document.querySelectorAll('.portfolio-item, .portfolio-item-vertical');
  const itemObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('show');
        itemObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  items.forEach(item => itemObserver.observe(item));

  /** ------------------
   *  APPROACH SECTION ANIMATION
   * ------------------ */
  const approachElements = document.querySelectorAll(".approach-label, .approach-heading, .approach-item");
  const approachObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("zoom-in");
        approachObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  approachElements.forEach(el => approachObserver.observe(el));

  /** ------------------
   *  CONTACT (zoom-in)
   * ------------------ */
  const zoomEls = document.querySelectorAll('.animate-zoom');
  const contactObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('show');
    });
  }, { threshold: 0.2 });
  zoomEls.forEach(el => contactObserver.observe(el));
});






  /** ------------------
   *  ABOUT PAGEEEEEEE  
   * ------------------ */

//  mission
 document.addEventListener("DOMContentLoaded", () => {
      const nocVmElements = document.querySelectorAll(
        ".noc-vm-section-header, .noc-vm-vision, .noc-vm-mission, .noc-vm-arrow, .noc-vm-cta"
      );

      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("noc-vm-show");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.3 });

      nocVmElements.forEach(el => observer.observe(el));
    });

  
// team.js

// Initialize Lucide icons
lucide.createIcons();

// Scroll reveal animation for team section
const teamObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      teamObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

// Observe cards and header
document.querySelectorAll('.noc-team-card, .noc-team-header').forEach(el => {
  teamObserver.observe(el);
});




  
  

  /** ------------------
   *  PORTFOLIO PAGE  - GALLERY
   * ------------------ */

  // Hamburger toggle
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    mobileMenu.classList.toggle("active");
  });

  // Scroll-triggered animation for gallery
  const galleryItems = document.querySelectorAll('.gallery-item');
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, {threshold:0.2});
  galleryItems.forEach(item => observer.observe(item));

  // Heading animation
  const galleryHeading = document.querySelector('.gallery-heading');
  const headingObserver = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        galleryHeading.classList.add('visible');
        headingObserver.unobserve(galleryHeading);
      }
    });
  },{threshold:0.5});
  headingObserver.observe(galleryHeading);

  // Parallax hover effect
  galleryItems.forEach(item=>{
    const img = item.querySelector('img');
    item.addEventListener('mousemove', e=>{
      const rect = item.getBoundingClientRect();
      const x = ((e.clientX - rect.left)/rect.width -0.5)*20;
      const y = ((e.clientY - rect.top)/rect.height -0.5)*20;
      img.style.transform = `scale(1.1) translate(${x}px,${y}px)`;
    });
    item.addEventListener('mouseleave', ()=>{
      img.style.transform = "scale(1)";
    });
  });







  // ========== PORTFOLIO PAGE SCRIPTS ==========

// Run only if .noc-portfolio-section exists (so it won't affect other pages)
document.addEventListener('DOMContentLoaded', () => {
  const portfolioSection = document.querySelector('.noc-portfolio-section');
  if (!portfolioSection) return; // stop if not on this page

  // ===== Lucide Icons Init =====
  if (window.lucide) {
    lucide.createIcons();
  }

  // ===== Filter Buttons =====
  const nocFilterButtons = document.querySelectorAll('.noc-filter-btn');
  const nocGalleryItems = document.querySelectorAll('.noc-gallery-item');

  nocFilterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelector('.noc-filter-btn.noc-active').classList.remove('noc-active');
      btn.classList.add('noc-active');

      const filter = btn.dataset.filter;
      nocGalleryItems.forEach(item => {
        if (filter === 'all' || item.dataset.category.split(' ').includes(filter)) {
          item.classList.remove('noc-hide');
        } else {
          item.classList.add('noc-hide');
        }
      });
    });
  });

  // ===== Bottom-to-top Scroll Animation =====
  const nocItems = document.querySelectorAll('.noc-gallery-item');
  const nocObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('noc-visible');
      } else {
        entry.target.classList.remove('noc-visible');
      }
    });
  }, { threshold: 0.15 });

  nocItems.forEach(item => nocObserver.observe(item));
});












