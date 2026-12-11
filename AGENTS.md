
- Meta (Facebook) iOS SDK is added as a remote SPM package directly in App.xcodeproj (not CapApp-SPM/Package.swift, which Capacitor regenerates); rely on SDK auto-logging only, never call activateApp manually, to avoid duplicate install/activation events.
- Free-tier limits (1 journey, 1 saved compilation) are enforced server-side by DB triggers and in compile-video; premium = is_premium and (lifetime or no/future expiry). Why: the UI check alone can be bypassed and Shotstack costs money.
- Journey types are constrained by the `journeys_type_check` DB constraint; adding a type needs a migration plus `JourneyType` and every per-type icon map. Why: an unlisted type fails to save silently for the user.
- Challenge reminders are one-time local notifications built by `src/lib/challenge-reminders.ts` for a few days ahead and rebuilt on app open and on the `reelive:clip-saved` event. Why: repeating notifications cannot skip what was already recorded, and iOS caps pending notifications at 64.
- The paywall's crossed-out price is derived from the StoreKit price in `src/lib/pricing.ts`; never hard-code prices. Why: the store stays the single source of prices.
- Challenge hub progress derives from unique local capture days within the challenge window; daily steps use capture order, matching reminder semantics, not inferred video contents. Why: clips have no category field.
- Challenge creation navigates to its detail page with a dismissible kickoff query parameter; replay uses the same dialog. Why: no persisted onboarding flag is required.
