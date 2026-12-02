
- Meta (Facebook) iOS SDK is added as a remote SPM package directly in App.xcodeproj (not CapApp-SPM/Package.swift, which Capacitor regenerates); rely on SDK auto-logging only, never call activateApp manually, to avoid duplicate install/activation events.
