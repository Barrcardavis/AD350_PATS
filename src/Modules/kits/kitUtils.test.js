import { describe, it, expect } from "vitest";
import { filterKits, searchKits, sortKits } from "./kitUtils";

describe("filterKits", () => {
  const kits = [
  { kit_id: 1, kit_revision: "A", clean_state: "post_clean" },
  { kit_id: 2, kit_revision: "B", clean_state: "pre_clean" },
  { kit_id: 3, kit_revision: "C", clean_state: "post_clean" },
];

  // -----------------------------------------------------------------------------
  // White-Box Testing: filterKits()
  // Test Case 1
  // Verifies that all records are returned when the filter value is "all".
  // Covers the true branch of the filter condition.
  // -----------------------------------------------------------------------------

  it("returns all kits when filter is all", () => {
    expect(filterKits(kits, "all")).toHaveLength(3);
  });

  // -----------------------------------------------------------------------------
  // White-Box Testing: filterKits()
  // Test Case 2
  // Verifies that only post_clean kits are returned.
  // Covers the false branch and loop iteration through the kit collection.
  // -----------------------------------------------------------------------------

  it("returns only post_clean kits", () => {
    const result = filterKits(kits, "post_clean");
    expect(result).toHaveLength(2);
  });

    // -----------------------------------------------------------------------------
  // White-Box Testing: searchKits()
  // Test Case 3
  // Verifies that searching by kit ID returns the matching record.
  // Covers search logic and loop iteration through the collection.
  // -----------------------------------------------------------------------------
  it("finds a kit by kit_id", () => {
    const result = searchKits(kits, "1");
    expect(result).toHaveLength(1);
    expect(result[0].kit_id).toBe(1);
  });

    // -----------------------------------------------------------------------------
  // White-Box Testing: sortKits()
  // Test Case 4
  // Verifies that kits are sorted by kit_id in ascending order.
  // Covers branch logic for the "kit_id" sort path.
  // -----------------------------------------------------------------------------
  it("sorts kits by kit_id", () => {
    const unsortedKits = [
      { kit_id: 3, kit_revision: "C", clean_state: "post_clean" },
      { kit_id: 1, kit_revision: "A", clean_state: "pre_clean" },
      { kit_id: 2, kit_revision: "B", clean_state: "post_clean" },
    ];

    const result = sortKits(unsortedKits, "kit_id");

    expect(result[0].kit_id).toBe(1);
    expect(result[1].kit_id).toBe(2);
    expect(result[2].kit_id).toBe(3);
  });
});