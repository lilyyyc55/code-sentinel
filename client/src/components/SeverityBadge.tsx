function SeverityBadge({ severity }: { severity: string }) {
  let colorClass = '';

  switch (severity) {
    case 'low':
      colorClass = 'green';
      break;
    case 'medium':
      colorClass = 'yellow';
      break;
    case 'high':
      colorClass = 'red';
      break;
    default:
      colorClass = 'default';
  }

  return <span className={`severity ${colorClass}`}>{severity}</span>;
}