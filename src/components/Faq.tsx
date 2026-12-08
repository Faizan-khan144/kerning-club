import { useState } from 'react';

const ITEMS = [
  {
    q: 'Do I need to be a designer to play?',
    a: 'No. You need an eye and two minutes. The rounds teach the eye by asking it to make one decision at a time — spacing, then tracking, then leading, then weight. Most people score in the sixties on their first set and in the eighties within a week.',
  },
  {
    q: 'How is a round actually scored?',
    a: 'Each round has an optical target and a tolerance band. Exactly on target is 100; the edge of the band is 0; everything else is linear in between. For the pair round it is simply how many correctly spaced pairs you picked out of three.',
  },
  {
    q: 'Can I play more than once a day?',
    a: 'Yes, as many times as you like. Only your best score for the day is kept, and the streak counts one day, not one run. The set itself stays the same until midnight so the day is a fair comparison.',
  },
  {
    q: 'Where do my scores live?',
    a: 'In your browser’s localStorage, on this device. There is no account and no server. Clearing site data clears your streak — so if the number matters to you, keep the habit on one browser.',
  },
  {
    q: 'Why these five typefaces?',
    a: 'Instrument Serif, Playfair Display, Space Grotesk, Geist and Geist Mono cover high-contrast serif, low-contrast serif and grotesque. Each one spaces differently, which is the point: you learn the face, not a formula. All five are self-hosted under the SIL Open Font License.',
  },
  {
    q: 'Does it work on a phone?',
    a: 'Yes. Letters are draggable with a thumb, the dials are native range inputs, and every screen reflows to a single column. The keyboard shortcuts are desktop gravy, not a requirement.',
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="faq">
      {ITEMS.map((item, index) => {
        const isOpen = open === index;
        return (
          <div className={`faq__item${isOpen ? ' is-open' : ''}`} key={item.q}>
            <h3 className="faq__heading">
              <button
                className="faq__trigger"
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${index}`}
                id={`faq-trigger-${index}`}
                onClick={() => setOpen(isOpen ? null : index)}
              >
                <span className="faq__q">{item.q}</span>
                <span className="faq__sign" aria-hidden="true" />
              </button>
            </h3>
            <div
              className="faq__panel"
              id={`faq-panel-${index}`}
              role="region"
              aria-labelledby={`faq-trigger-${index}`}
            >
              <div className="faq__panel-inner">
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
