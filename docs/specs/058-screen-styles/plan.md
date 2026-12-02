# Screen styles implementation plan

## In one minute

- Wir vergleichen die exportierten Dateien anhand ihrer Prüfsummen mit den beiden Originalen.
- Wir klassifizieren die Inline-Stile auf allen aktuellen Artboards und dokumentieren, welche Varianten zu Metadaten und Kennungen gehören.
- Ein separater Browserlauf prüft den gerenderten Inhalt, das Layout und die berechneten CSS-Werte vor und nach der Umstellung.
- Vor der Übergabe vergleichen wir die veröffentlichten Projektdateien mit der geprüften Fassung.

## Work and checks

1. Hold the source versions in the spec fixed. Compare each unclassed style with the historical rows and inspect the rendered contexts. Assign shared meaning, reusable existing class, or page layout. Prove removals against the cascade.
2. Stage the two approved text families in the Design System bundle, its guide, the repository mirror, and the UI stylesheet. Use the existing exporter's direct recognition of bundle classes. Verify the UI build ships the same declarations.
3. Apply the conversions and correct the two local rules against the bundle. Compare every artboard, including its theme and device, with the original. The only intentional rendering changes are wrapping chat text and block layout of error code. Check the exporter's text, navigation and warning baseline. Verify the sync instructions against the actual artifact surface.
4. Publish version-checked patches to the approved targets. Read back paths and SHA-256 hashes against the staged projects. Record final versions and head checks in the PR.
