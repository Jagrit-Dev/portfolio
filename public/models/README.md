# 3D models (the GLB slot)

Drop a file here and that device switches to it automatically. Anything missing keeps the
built-in procedural device. No code changes, no config.

| File | Device | Station |
|---|---|---|
| `laptop.glb` | laptop | Home, Fullstroke |
| `phone.glb` | phone | BookMyDeals |
| `tablet.glb` | tablet | Website design |
| `display.glb` | desktop display | MWF |
| `slab.glb` | glass slab | not used now |
| `monolith.glb` | acrylic monolith | Contact |

`laptop.glb` is "Laptop" by Aullwen (Sketchfab, CC BY 4.0), prepared with
`node scripts/make-laptop-glb.cjs <download> public/models/laptop.glb`. `display.glb` is
an iMac by dub (Sketchfab, CC BY 4.0), prepared the same way with `scripts/make-display-glb.cjs`.
`phone.glb` (iPhone by DatSketch) and `tablet.glb` (iPad by ArjB), both Sketchfab CC BY 4.0, come from
`scripts/make-handheld-glb.cjs`. All four licences need the credit line on the contact slide (`src/Overlays.jsx`).

## The contract

1. **A mesh named `Screen`.** A flat quad (or any flat mesh) where the live website should
   appear. Its position, size and orientation are read from the geometry, so you never
   size or place the screen by hand. Round corners and a notch in the mesh are followed too. Works for tilted screens (an open laptop lid).
2. **The `Screen` normal must face the viewer.** If the site shows up mirrored or not at
   all, flip the normals in Blender.
3. **Any scale, any origin.** The model is auto-fitted to the stage width of the
   built-in device and centred, so it will sit in the same place.
4. **Face the camera down +Z** (Blender: front view, Y-forward export defaults are fine).
5. **PBR materials are kept as authored.** Lighting comes from the scene's studio lights.
   Draco compression is supported.
6. `monolith.glb` does not need a `Screen` (it has no live site).

For a reasonable download keep each model under ~2 MB and textures at 2K or less.

## Trying variants

Open the site with `?models=<folder>` to load from `public/models/<folder>/` instead,
for example `?models=v2`. `_test/laptop.glb` is a throwaway test model made by
`node scripts/make-test-glb.cjs`; delete the `_test` folder when you no longer need it.

## Not built yet

Animating parts (opening a laptop lid, a swivelling display) is not supported yet.
