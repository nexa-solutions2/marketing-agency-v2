import { siteConfig } from '@/config/site.config';
import { OdometerNumber } from '@/components/common/OdometerNumber';

export function StatsStripSection() {
  const verifiedStats = siteConfig.verifiedStats;
  if (verifiedStats.length === 0) {
    return null;
  }

  const repeatedStats = [...verifiedStats, ...verifiedStats];

  return (
    <section className="sec-5-home-3 overflow-hidden">
      <div className="pt-60 pb-60 orisa-light-stats-strip">
        <div className="d-flex align-items-center justify-content-center gap-5 scroll-move-right">
          {repeatedStats.map((stat, idx) => (
            <div key={`${stat.label}-${idx}`} className="text-center orisa-stat-item">
              <h2 className="h2 fz-ds-2 fw-600 mb-1 neutral-900">
                <OdometerNumber prefix={stat.prefix} count={stat.count} suffix={stat.suffix} />
              </h2>
              <h3 className="h6 fw-500 neutral-500 mb-0">{stat.label}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
