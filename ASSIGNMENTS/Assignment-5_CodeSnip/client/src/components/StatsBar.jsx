export default function StatsBar({ allSnippets }) {
  const total = allSnippets.length;
  const favorites = allSnippets.filter((s) => s.isFavorite).length;
  const memorized = allSnippets.filter((s) => s.memorized).length;
  const totalCopies = allSnippets.reduce((sum, s) => sum + (s.copies || 0), 0);

  const stats = [
    { label: 'Total Snippets', value: total },
    { label: 'Favorites', value: favorites },
    { label: 'Memorized (Prep)', value: `${memorized}/${total}` },
    { label: 'Total Copies', value: totalCopies },
  ];

  return (
    <section className="stats-bar">
      {stats.map((item) => (
        <div key={item.label} className="stat-card">
          <span className="stat-value">{item.value}</span>
          <span className="stat-label">{item.label}</span>
        </div>
      ))}
    </section>
  );
}
