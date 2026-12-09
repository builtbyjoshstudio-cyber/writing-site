/* Lightweight accessible 16:9 slide gallery for J.S. Warden book pages. */
(function () {
  'use strict';

  function initGallery(root) {
    var slides = Array.prototype.slice.call(root.querySelectorAll('[data-slide]'));
    var thumbs = Array.prototype.slice.call(root.querySelectorAll('[data-gallery-thumb]'));
    var prevBtn = root.querySelector('[data-gallery-prev]');
    var nextBtn = root.querySelector('[data-gallery-next]');
    var countEl = root.querySelector('[data-gallery-count]');
    var captionEl = root.querySelector('[data-gallery-caption]');
    if (!slides.length) return;

    var current = 0;

    function show(nextIndex, userTriggered) {
      var n = slides.length;
      current = ((nextIndex % n) + n) % n;

      slides.forEach(function (slide, idx) {
        var active = idx === current;
        slide.hidden = !active;
        slide.classList.toggle('is-active', active);
        if (active) {
          var img = slide.querySelector('img');
          if (img && img.loading === 'lazy') img.loading = 'eager';
        }
      });

      thumbs.forEach(function (btn, idx) {
        var active = idx === current;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        if (active && userTriggered && typeof btn.scrollIntoView === 'function') {
          btn.scrollIntoView({ inline: 'nearest', block: 'nearest' });
        }
      });

      if (countEl) countEl.textContent = (current + 1) + ' / ' + n;
      if (captionEl) captionEl.textContent = slides[current].getAttribute('data-caption') || '';
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        show(current - 1, true);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        show(current + 1, true);
      });
    }
    thumbs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(btn.getAttribute('data-gallery-thumb'), 10);
        if (!isNaN(idx)) show(idx, true);
      });
    });

    root.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        show(current - 1, true);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        show(current + 1, true);
      } else if (e.key === 'Home') {
        e.preventDefault();
        show(0, true);
      } else if (e.key === 'End') {
        e.preventDefault();
        show(slides.length - 1, true);
      }
    });

    show(0, false);
  }

  function initAll() {
    var galleries = document.querySelectorAll('[data-gallery]');
    for (var i = 0; i < galleries.length; i++) {
      initGallery(galleries[i]);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
