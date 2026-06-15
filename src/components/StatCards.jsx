import { useState, useEffect } from 'react';
import { fetchShipments } from '../api/shippingApi';

const cardConfigs = [
  {
    key: 'total_shipments',
    title: 'Total Shipments',
    icon: 'inventory_2',
    colorClass: 'total',
    trendDirection: 'up',
    trendValue: '3.8%',
    trendLabel: 'this week',
  },
  {
    key: 'pending',
    title: 'Pending',
    icon: 'pending_actions',
    colorClass: 'pending',
    trendDirection: 'down',
    trendValue: '1.4%',
    trendLabel: 'from last week',
  },
  {
    key: 'delivered',
    title: 'Delivery',
    icon: 'local_shipping',
    colorClass: 'delivery',
    trendDirection: 'up',
    trendValue: '2.8%',
    trendLabel: 'this month',
  },
  {
    key: 'completed',
    title: 'Completed',
    icon: 'check_circle',
    colorClass: 'completed',
    trendDirection: 'up',
    trendValue: '2.3%',
    trendLabel: 'this week',
  },
];

function StatCards() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await fetchShipments(1, 1);
        setStats(data.stats);
      } catch (err) {
        console.error('Failed to load stats:', err);
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  const formatNumber = (num) => {
    if (num >= 1000) {
      return num.toLocaleString();
    }
    return num;
  };

  return (
    <div className="stat-cards-row">
      <div className="row g-3">
        {cardConfigs.map((card, index) => (
          <div className="col-xl-3 col-lg-3 col-md-6 col-sm-6 col-12" key={card.key}>
            <div
              className={`stat-card ${card.colorClass} animate-fade-in animate-delay-${index + 1}`}
              id={`stat-${card.key}`}
            >
              <div className="stat-card-header">
                <span className="stat-card-title flex items-center gap-2"><span className="material-icons-outlined
                text-[#7c3aed]">{card.icon}</span> {card.title}</span>
                <span className="stat-card-menu material-icons-outlined">more_horiz</span>
              </div>

              {loading ? (
                <>
                  <div className="skeleton" style={{ width: '80px', height: '32px', marginBottom: '8px' }} />
                  <div className="skeleton" style={{ width: '120px', height: '14px' }} />
                </>
              ) : (
                <>
                  <div className="stat-card-value">
                    {stats ? formatNumber(stats[card.key]) : '—'}
                  </div>
                  <div className={`stat-card-trend ${card.trendDirection}`}>
                    <span className="material-icons-outlined" style={{ fontSize: '14px' }}>
                      {card.trendDirection === 'up' ? 'trending_up' : 'trending_down'}
                    </span>
                    {card.trendDirection === 'up' ? 'Up' : 'Down'} by {card.trendValue}
                    <span className="stat-card-trend-label">{card.trendLabel}</span>
                  </div>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StatCards;
