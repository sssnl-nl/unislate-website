/**
 * Unislate Scroll Storytelling Engine
 * 
 * Recreates the Framer "Ultimate Scroll Text" scroll-linked word-by-word reveal
 * interaction within Unislate's native design tokens and architecture.
 */

import { STORYTELLING_BEATS } from './storytelling-data.js';

export function initStorytellingScroll() {
  const section = document.getElementById('storytellingSection');
  if (!section) return;

  const contentContainer = document.getElementById('storytellingContent');
  if (!contentContainer) return;

  const brandWrap = section.querySelector('.story-brand-wrap');

  // Reduced motion preference check
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motionQuery.matches) {
    const allWords = section.querySelectorAll('.story-word');
    allWords.forEach(w => {
      w.classList.add('is-revealed');
      w.style.setProperty('--word-p', '1');
    });
    if (brandWrap) {
      brandWrap.classList.add('is-drawn');
    }
    return;
  }

  // Cache word DOM elements grouped by beat
  let cachedWordItems = [];
  let lastBrandWordItem = null;

  function calculateWordRanges() {
    cachedWordItems = [];
    lastBrandWordItem = null;
    const lastBrandWordEl = brandWrap ? brandWrap.querySelector('.story-word:last-of-type') : null;
    const beatElements = section.querySelectorAll('.story-beat');

    beatElements.forEach((beatEl) => {
      const beatOrder = parseInt(beatEl.getAttribute('data-beat'), 10);
      const beatData = STORYTELLING_BEATS.find(b => b.order === beatOrder);
      if (!beatData) return;

      const [bStart, bEnd] = beatData.scrollRange;
      const wordEls = Array.from(beatEl.querySelectorAll('.story-word'));
      const count = wordEls.length;
      if (count === 0) return;

      const duration = (bEnd - bStart) / count;

      wordEls.forEach((el, index) => {
        const wStart = bStart + index * duration;
        const wEnd = wStart + duration;

        const item = {
          el,
          start: wStart,
          end: wEnd,
          lastP: -1,
          isRevealed: false
        };

        if (el === lastBrandWordEl) {
          lastBrandWordItem = item;
        }

        cachedWordItems.push(item);
      });
    });
  }

  calculateWordRanges();

  // Scroll calculation
  let isIntersecting = false;
  let rafId = null;

  function updateProgress() {
    const rect = section.getBoundingClientRect();
    const totalScroll = rect.height - window.innerHeight;

    let progress;
    if (totalScroll <= 0) {
      // Content-driven height (mobile/tablet): reveal smoothly as section scrolls through viewport
      const startY = window.innerHeight * 0.85;
      const endY = window.innerHeight * 0.25;
      const span = startY - endY + rect.height * 0.35;
      progress = span > 0 ? (startY - rect.top) / span : 1;
      progress = Math.max(0, Math.min(1, progress));
    } else {
      // Progress ranges from 0 (section top hits viewport top)
      // to 1 (section finishes its scroll and unpins)
      progress = -rect.top / totalScroll;
      progress = Math.max(0, Math.min(1, progress));
    }

    // Update each word efficiently without layout thrashing
    for (let i = 0; i < cachedWordItems.length; i++) {
      const item = cachedWordItems[i];
      let p = 0;

      if (progress <= item.start) {
        p = 0;
      } else if (progress >= item.end) {
        p = 1;
      } else {
        p = (progress - item.start) / (item.end - item.start);
      }

      // Only update DOM if the state changed significantly
      if (
        Math.abs(p - item.lastP) > 0.005 ||
        (p === 0 && item.lastP !== 0) ||
        (p === 1 && item.lastP !== 1)
      ) {
        item.lastP = p;
        item.el.style.setProperty('--word-p', p.toFixed(3));

        if (p >= 0.5) {
          if (!item.isRevealed) {
            item.el.classList.add('is-revealed');
            item.isRevealed = true;
          }
        } else {
          if (item.isRevealed) {
            item.el.classList.remove('is-revealed');
            item.isRevealed = false;
          }
        }
      }
    }

    // Synchronize hand-drawn pencil scribble underline beneath SAGOUS BV
    if (brandWrap && lastBrandWordItem) {
      if (lastBrandWordItem.lastP >= 0.85) {
        if (!brandWrap.classList.contains('is-drawn')) {
          brandWrap.classList.add('is-drawn');
        }
      } else if (lastBrandWordItem.lastP < 0.4) {
        if (brandWrap.classList.contains('is-drawn')) {
          brandWrap.classList.remove('is-drawn');
        }
      }
    }
  }

  function onScroll() {
    if (!isIntersecting) return;
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      updateProgress();
      rafId = null;
    });
  }

  // IntersectionObserver to only compute during viewport visibility
  const observer = new IntersectionObserver((entries) => {
    isIntersecting = entries[0].isIntersecting;
    if (isIntersecting) {
      updateProgress();
    }
  }, {
    rootMargin: '100px 0px 100px 0px'
  });

  observer.observe(section);

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    calculateWordRanges();
    updateProgress();
  }, { passive: true });

  // Initial calculation
  updateProgress();
}
