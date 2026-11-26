/**
 * Unislate Scroll Storytelling Content Data Repository
 * 
 * Strict Editorial Copy — Sagous B.V. Brand Narrative
 * Editable data structure for the scroll-driven storytelling section.
 * Separated from layout & animation logic to keep content easily editable.
 */

export const STORYTELLING_BEATS = [
  {
    order: 1,
    id: 'beat-1',
    // Scroll progress range [start, end] allotted to this beat
    scrollRange: [0.02, 0.22],
    lines: [
      { text: "Behind every Unislate product" },
      { text: "is SAGOUS BV" }
    ],
    highlights: [
      {
        phrase: "SAGOUS BV",
        type: "brand-accent"
      }
    ]
  },
  {
    order: 2,
    id: 'beat-2',
    // 0.22 - 0.25 is pause after Beat 1
    scrollRange: [0.25, 0.49],
    lines: [
      { text: "We design it, build it and look after it," },
      { text: "so it keeps working long after launch." }
    ],
    highlights: []
  },
  {
    order: 3,
    id: 'beat-3',
    // 0.49 - 0.52 is pause after Beat 2
    scrollRange: [0.52, 0.74],
    lines: [
      { text: "Thoughtful engineering, simple experiences" },
      { text: "and products made for the real world." }
    ],
    highlights: []
  },
  {
    order: 4,
    id: 'beat-4',
    // 0.74 - 0.77 is pause after Beat 3
    // 0.77 - 0.94 is Beat 4 reveal
    // 0.94 - 1.00 is final hold before unpinning
    scrollRange: [0.77, 0.94],
    lines: [
      { text: "Built once, cared for always." }
    ],
    highlights: [
      {
        phrase: "Built once, cared for always.",
        type: "brand-accent-full"
      }
    ]
  }
];

/**
 * Generates semantic HTML markup for the storytelling section from the data beats.
 */
export function generateStorytellingMarkup(beats = STORYTELLING_BEATS) {
  return beats.map((beat) => {
    const isClosing = beat.order === 4;
    const highlightPhrases = (beat.highlights || []).map(h => h.phrase);
    
    // Set of individual words (normalized) in highlight phrases
    const highlightWords = new Set(
      highlightPhrases.flatMap(p => 
        p.split(/\s+/).map(w => w.replace(/[.,]/g, '').toLowerCase())
      )
    );

    const greenWords = new Set(['sagous', 'bv']);

    const linesHTML = beat.lines.map((lineObj) => {
      if (beat.order === 1 && lineObj.text.includes('SAGOUS BV')) {
        return `<span class="story-line"><span class="story-word">is</span> <span class="story-brand-wrap" id="storyBrandWrap"><span class="story-word story-highlight story-word-green">SAGOUS</span> <span class="story-word story-highlight story-word-green">BV</span><svg class="story-scribble-svg" viewBox="0 0 260 4" fill="none" preserveAspectRatio="none" aria-hidden="true"><path class="story-scribble-path" pathLength="1" d="M 0 2 L 260 2" /></svg></span></span>`;
      }

      const words = lineObj.text.trim().split(/\s+/);
      const wordsHTML = words.map((word) => {
        const cleanWord = word.replace(/[.,]/g, '').toLowerCase();
        const isHighlight = highlightWords.has(cleanWord);
        const isGreen = greenWords.has(cleanWord);
        const highlightClass = isHighlight ? ' story-highlight' : '';
        const greenClass = isGreen ? ' story-word-green' : '';
        return `<span class="story-word${highlightClass}${greenClass}">${word}</span>`;
      }).join(' ');

      return `<span class="story-line">${wordsHTML}</span>`;
    }).join('\n                <br class="desktop-br">\n                ');

    return `              <!-- Beat ${beat.order} -->
              <p class="story-beat${isClosing ? ' story-beat-closing' : ''}" data-beat="${beat.order}">
                ${linesHTML}
              </p>`;
  }).join('\n\n');
}
