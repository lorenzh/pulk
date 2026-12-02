# Screen styles and design export

## In one minute

- Wir prüfen, welche Inline-Stile der Screens eine gemeinsame Bedeutung haben und welche zum Layout einer einzelnen Seite gehören.
- Vor der Umstellung gleichen wir die Fundstellen aus Change 047 mit der aktuellen Screens-Version ab.
- Die Screens sollen lange Chat-Texte und Fehlercode genauso darstellen wie das CSS im Repository.
- Der Sync-Schritt soll die drei Design-Dateien eindeutig identifizieren und nach dem Veröffentlichen prüfen, welche Inhalte sich geändert haben.

## Starting evidence

Issue [#58](https://github.com/lorenzh/pulk/issues/58) follows change 047. The historical inventory in [task 03](../047-design-system-components/tasks/03-screens-artifact.md#criterion-3-the-90-remaining-unclassed-patterns) records 90 distinct element/declaration patterns and 2,389 occurrences. This is a historical count. Record the current Screens and Design System artifact versions and run the same inventory before selecting changes.

## Behaviour to specify

For each pattern, inspect its rendered context and record the disposition and reason. Reuse an existing class when its meaning and computed style match. Propose a shared class for repeated UI concepts, and retain page-specific layout inline. Verify template-generated classes on rendered elements. The first audit candidates are the theme segment button (219 occurrences), muted metadata (149 block spans), and scrollable preformatted content (87 occurrences).

For the two local rules, the proposed reference is the repository bundle. Check long chat text with overflow wrapping and the block layout of error code before accepting the change.

The export instructions must identify the Screens artifact type, describe the verified rooted publish form, stop on missing or ambiguous target paths, and compare the file inventory and contents before and after publishing. Only the two token files and component bundle may change during that sync.

## Remaining evidence

The classification, current artifact measurements, owner decisions on shared classes, and independent specification review are pending. Screen copy, states, transitions and React component implementation are outside scope.
