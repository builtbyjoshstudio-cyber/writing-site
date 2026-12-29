// GA4 event listeners for writing.builtbyjoshstudio.com (copied from cooking.builtbyjoshstudio.com/js/ga4-events.js)
// Loaded as a separate shared block; does not modify the existing gtag init snippet.

(function () {
  'use strict';

  // -- 1. Etsy outbound clicks ------------------------------------------------
  document.addEventListener('click', function (e) {
    const link = e.target.closest('a');
    if (!link || !link.href) return;
    if (link.href.indexOf('etsy.com') === -1) return;
    if (typeof gtag === 'function') {
      gtag('event', 'etsy_click', {
        link_url: link.href,
        link_domain: 'etsy.com',
        link_text: (link.innerText || '').trim().substring(0, 100),
        outbound: true,
        transport_type: 'beacon'
      });
    }
  });

  // -- 1b. Redbubble outbound clicks (same pattern; RB's own GA hookup is dead
  //        Universal Analytics, so our side of the funnel is the measurable side)
  document.addEventListener('click', function (e) {
    const link = e.target.closest('a');
    if (!link || !link.href) return;
    if (link.href.indexOf('redbubble.com') === -1) return;
    if (typeof gtag === 'function') {
      gtag('event', 'redbubble_click', {
        link_url: link.href,
        link_domain: 'redbubble.com',
        link_text: (link.innerText || '').trim().substring(0, 100),
        outbound: true,
        transport_type: 'beacon'
      });
    }
  });

  // -- 1c. YouTube outbound clicks (same pattern). The kitchen-videos page sends
  //        people to YouTube from several places per video -- the chapter deep-links,
  //        the real-time/uncut button, and "Watch on YouTube" -- so record which one
  //        was used and which video it pointed at.
  document.addEventListener('click', function (e) {
    const link = e.target.closest('a');
    if (!link || !link.href) return;
    if (link.href.indexOf('youtube.com') === -1 && link.href.indexOf('youtu.be') === -1) return;
    if (typeof gtag !== 'function') return;
    const m = link.href.match(/(?:v=|youtu\.be\/)([\w-]{11})/);
    const t = link.href.match(/[?&]t=(\d+)s/);
    gtag('event', 'youtube_click', {
      link_url: link.href,
      video_id: m ? m[1] : '',
      start_seconds: t ? parseInt(t[1], 10) : 0,
      link_kind: link.closest('.vid-chapters') ? 'chapter' : 'button',
      link_text: (link.innerText || '').trim().substring(0, 100),
      outbound: true,
      transport_type: 'beacon'
    });
  });

  // -- 1d. Gumroad outbound clicks (direct DRM-free EPUB checkout on Gumroad)
  document.addEventListener('click', function (e) {
    const link = e.target.closest('a');
    if (!link || !link.href) return;
    if (link.href.indexOf('gumroad.com') === -1) return;
    if (typeof gtag !== 'function') return;
    const m = link.href.match(/gumroad\.com\/l\/([\w-]+)/);
    const key = link.getAttribute('data-checkout');
    const config = key && window.CHECKOUT_CONFIG && window.CHECKOUT_CONFIG[key];
    const itemName = link.getAttribute('data-item-name') || (config ? config.name : '');
    const rawPrice = link.getAttribute('data-item-price') || (config ? config.price : '');
    const value = parseFloat(rawPrice) || 0;
    const ctaPos = link.closest('.sample-end') ? 'end' : (link.closest('.jsw-preview') ? 'hero' : 'catalog');
    gtag('event', 'gumroad_click', {
      link_url: link.href,
      link_domain: 'gumroad.com',
      product_slug: m ? m[1] : '',
      item_name: itemName,
      value: value,
      currency: 'USD',
      source_page: window.location.pathname,
      cta_position: ctaPos,
      link_text: (link.innerText || '').trim().substring(0, 100),
      outbound: true,
      transport_type: 'beacon'
    });
  });
})();
