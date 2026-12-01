import { MARQUEE_TOPICS } from '@/data/marketing-data';

export function MarqueeTickerSection() {
  const repeatedTopics = [...MARQUEE_TOPICS, ...MARQUEE_TOPICS];

  return (
    <section className="sec-2-home-3 overflow-hidden">
      <div className="orisa-light-marquee py-4 carouselTicker carouselTicker-right">
        <ul className="d-flex align-items-center justify-content-center gap-4 carouselTicker__list">
          {repeatedTopics.map((topic, index) => (
            <li key={`${topic}-${index}`} className="d-flex align-items-center gap-4">
              <h2 className="h5 neutral-900 fw-600 mb-0 text-nowrap">{topic}</h2>
              <svg className="scroll-rotate" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                <path
                  d="M20 0C20.3015 10.9184 29.0816 19.6985 40 20C29.0816 20.3015 20.3015 29.0816 20 40C19.6985 29.0816 10.9184 20.3015 0 20C10.9184 19.6985 19.6985 10.9184 20 0Z"
                  fill="#F0460E"
                />
              </svg>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
