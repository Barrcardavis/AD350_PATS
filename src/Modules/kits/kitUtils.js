export function filterKits(kits, filter) {
  return filter === "all"
    ? kits
    : kits.filter((k) => k.clean_state === filter);
}

export function searchKits(kits, search) {
  const term = search.toLowerCase();

  return kits.filter(
    (k) =>
      k.kit_id.toString().includes(term) ||
      k.kit_revision.toLowerCase().includes(term) ||
      k.clean_state.toLowerCase().includes(term)
  );
}

export function sortKits(kits, sortBy) {
  return [...kits].sort((a, b) => {
    if (sortBy === "kit_id") return a.kit_id - b.kit_id;

    if (sortBy === "kit_revision") {
      return a.kit_revision.localeCompare(b.kit_revision);
    }

    if (sortBy === "delivered_at") {
      return new Date(b.delivered_at) - new Date(a.delivered_at);
    }

    return 0;
  });
}