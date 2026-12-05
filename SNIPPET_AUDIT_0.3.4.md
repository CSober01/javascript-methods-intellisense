# Snippet Audit — 0.3.4

## Inventory

- Original collection: 67 entries
- xabikos-derived collection: 45 entries
- Total: 112 snippet definitions
- No snippet definitions were removed or merged.
- Numeric Tab Stops were removed from snippet bodies; default text remains as literal insertion text.

## Method completion behavior

- Method suggestions continue to trigger after `.`.
- Selecting `.filter` inserts `.filter((item) => condition)` without Tab Stops.
- The completion documentation includes a concrete example: `const adults = users.filter((user) => user.age >= 18);`.
- Equivalent examples are included for common methods such as `map`, `reduce`, `find`, `some`, `every`, `sort`, `flatMap`, String, Promise, and DOM methods.
- Method insertion templates contain no numeric Tab Stop syntax.

## Type inference

- Rest parameters are inferred as Arrays for function declarations, e.g. `function sum(...num) {}`.
- Rest parameters in parenthesized arrow-function parameters are also recognized.
- This remains a same-file heuristic, not full TypeScript semantic analysis.

## Preservation

- Original and xabikos snippet definitions are retained.
- Existing prefixes and aliases are preserved.
- No duplicate or overlapping definitions were removed.
