
- Meta (Facebook) iOS SDK is added as a remote SPM package directly in App.xcodeproj (not CapApp-SPM/Package.swift, which Capacitor regenerates); rely on SDK auto-logging only, never call activateApp manually, to avoid duplicate install/activation events.
- Free-tier limits (1 journey, 1 saved compilation) are enforced server-side by DB triggers and in compile-video; premium = is_premium and (lifetime or no/future expiry). Why: the UI check alone can be bypassed and Shotstack costs money.
