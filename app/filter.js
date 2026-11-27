// The finder's brain: which deals match the shopper's search and filters, and in what order they show.
// Pure functions over the deal list, so the list view and the counts in the toolbar always agree.

import { percentOff, savedAmount } from './format.js';

export const VERDICT_RANK = { 'New low': 0, 'Strong price': 1, 'Modest cut': 2 };

export function categoriesOf(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function storesOf(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

export function matchesFilters(deal, filters) {
  const q = (filters.q || '').trim().toLowerCase();
  if (q !== '') {
    const haystack = `${deal.title} ${deal.store} ${deal.category} ${deal.verdict}`.toLowerCase();
    if (!haystack.includes(q)) return false;
  }
  if (filters.category && deal.category !== filters.category) return false;
  if (filters.store && deal.store !== filters.store) return false;
  if (filters.minDiscount && percentOff(deal) < filters.minDiscount) return false;
  if (filters.verdict && deal.verdict !== filters.verdict) return false;
  return true;
}

export function filterDeals(deals, filters) {
  return deals.filter((deal) => matchesFilters(deal, filters));
}

export function sortDeals(deals, sort) {
  const byDiscount = (a, b) => percentOff(b) - percentOff(a) || a.price - b.price;
  const sorted = [...deals];
  switch (sort) {
    case 'discount':
      sorted.sort(byDiscount);
      break;
    case 'savings':
      sorted.sort((a, b) => savedAmount(b) - savedAmount(a) || byDiscount(a, b));
      break;
    case 'price-low':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'verdict':
    default:
      sorted.sort(
        (a, b) =>
          VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || byDiscount(a, b),
      );
      break;
  }
  return sorted;
}

export function topDeals(deals, count) {
  return sortDeals(deals, 'verdict').slice(0, count);
}
