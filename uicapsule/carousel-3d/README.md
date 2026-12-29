# UICapsule — 3D Carousel

Source component adapted from the MIT-licensed UICapsule carousel-3d registry.

- Original demo: https://www.uicapsule.com/ui/carousel-3d
- Registry: https://www.uicapsule.com/r/carousel-3d.json
- Source: https://github.com/kyh/uicapsule/tree/main/content/carousel-3d

The carousel source preserves the upstream entrance timing, friction, snapping, autorotation, drag, touch and wheel gestures. The only source-level adaptation is the `cn` import, redirected to the portal's tiny local class-name helper.

The portal integration uses the existing SDMON service API where records exist, and falls back to the current public catalogue when the development service table is empty. On browsers without a WebGPU adapter, it renders a responsive service-card fallback instead of failing the dashboard.

The uploaded SDMON logo is not modified or embedded in carousel artwork.
