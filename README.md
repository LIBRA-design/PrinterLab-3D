# PrinterLab 3D — Prototype 0.1

Free mobile-first first-person office/computer-shop printer training prototype.

## Included
- Three.js 3D shop environment and multifunction printer
- First-person movement, camera look, mobile joystick and drag-to-look
- Desktop WASD, mouse look and E interaction
- Basic collision boundaries
- Open/close paper tray and scanner lid
- PWA manifest and basic service worker

## Publish
GitHub repository Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save. Open the Pages URL in Android Chrome.

## Controls
Android: left joystick to move, drag right side to look, tap INTERACT near printer.
Desktop: WASD to move, mouse drag to look, E to interact.

## Limitations
Educational prototype only. It does not connect to or control a physical printer. Three.js is loaded from jsDelivr, so the first load needs internet access.

## Next milestones
Accurate component interaction, paper loading lessons, print-job configuration, photo/2×2 workflows, fault injection, troubleshooting lessons and progress tracking.
