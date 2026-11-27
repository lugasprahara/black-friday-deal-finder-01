// Small formatting helpers shared by every view: money, percentages, dates and HTML escaping.
// Nothing here knows about the deal data's shape beyond the fields it is handed.

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

export function usd(amount) {
  const rounded = Math.round(amount * 100) / 100;
  return Number.isInteger(rounded)
    ? `$${rounded.toLocaleString('en-US')}`
    : `$${rounded.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function percentOff(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savedAmount(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export function checkedDay(iso) {
  const day = new Date(iso).toLocaleDateString('en-US', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
  const time = new Date(iso).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'UTC',
  });
  return `${day}, ${time} UTC`;
}
