# Box face offer cue

- **Intent:** Make the scroll instruction look printed on the closed gift box, not like a floating banner.
- **Behavior:** Show gold “SCROLL TO / REVEAL OFFER” lettering with down chevrons while the box is closed; fade it with the closed-box scene as it opens. Hide it when reduced motion removes the box scene.
- **Approaches:** Reuse a raster decal, or render responsive text and chevrons in the existing Motion layer. Use responsive text and chevrons so the cue stays crisp and follows the existing box fade.
- **Scope:** Replace the current prompt graphic and tie its opacity to `closedOpacity`; preserve the scroll-driven offer reveal.
