# Task: upscale the Keonda design, end to end

Status: defined 2026-11-16, not started. Repo: `super-solid/keonda` (private).
Live app: https://apps.apple.com/us/app/keonda/id6785094649

## Goal

Rebuild Keonda's visual design from the ground up so that it reads as a premium product for
the sea. Keep every feature. Change how each screen looks and feels.

## Scope

1. **Audit.** Screenshot every screen and state on a real iPhone: onboarding, the live boat
   chart, chat (guest, captain, provider), the marketplace, listings, checkout, profile and
   empty and error states. Put the set in one Figma page.
2. **Design system.** Define the tokens before you draw screens: colour (light and dark),
   a type scale, spacing, radii, elevation and motion. One accent colour.
3. **Components.** Redesign the shared parts first: buttons, inputs, cards, list rows, the map
   pins, chat bubbles, sheets, tab bar and headers.
4. **Screens.** Redesign each screen from the audit with the new components. The chart and the
   marketplace come first. They carry the product.
5. **Implementation.** Move the app to the tokens and components. Do one screen per pull request.
6. **Store assets.** Make new App Store screenshots and a preview video from the new build.
7. **Portfolio.** Replace Keonda's card on julianmirigoyen.online with a screenshot of the new
   design. Keonda has no image there today.

## Done when

- Every screen in the audit has a new design in Figma and in the app.
- The app has no hard-coded colour or font size outside the tokens.
- Before and after screenshots of each screen sit side by side in Figma.
- The new App Store screenshots are live.

## Open questions for Julian

- Who designs: Julian, Astra (Codex), or an outside designer?
- Is there a reference app or brand whose level Keonda should match?
- Does the Luxy brand need to move with it? Luxy is the complementary product.
