import { MetricCard } from '../../components/dashboard/MetricCard';
import { formatCurrency } from '../../utils/formatters';

export function DashboardOverview({ stats }) {
  const cards = [
    {
      label: 'ចំណូលសរុបប្រចាំខែ',
      value: formatCurrency(stats.revenueTotal),
      icon: 'bi-cash-stack',
      tone: 'emerald',
    },
    {
      label: 'បន្ទប់សរុប',
      value: stats.roomCount,
      icon: 'bi-door-open',
      tone: 'sky',
    },
    {
      label: 'អតិថិជន',
      value: stats.customerCount,
      icon: 'bi-people',
      tone: 'slate',
    },
    {
      label: 'ចំណូលសរុប',
      value: formatCurrency(stats.paymentTotal),
      icon: 'bi-credit-card',
      tone: 'amber',
    },
    {
      label: 'ចំណាយសរុប',
      value: formatCurrency(stats.expenseTotal),
      icon: 'bi-receipt',
      tone: 'rose',
    },
  ];

  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
      {cards.map((card) => (
        <MetricCard key={card.label} {...card} />
      ))}
    </section>
  );
}
