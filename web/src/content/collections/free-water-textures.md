---
title: Free water textures (PBR)
description: Free water, droplet and wet surface PBR textures with colour, normal and roughness maps, mostly CC0, from Poly Haven, ambientCG and more.
hub: textures
search:
  q: water
  types: [material, texture]
  free: true
  exclude: ["Unreal Logo", "Weathered Pvc", "Leaking", "Water Lily", "Cup Stain", "Water Stain", "Surface Imperfections"]
aliases: [water texture, water droplets texture, wet surface texture, water pbr]
related: [free-snow-textures, free-sand-textures, free-stone-textures, free-grass-textures]
faq:
  - q: Can a texture make animated water?
    a: A static texture will not move by itself, but you can scroll its normal map across a plane, or use it in a water shader. For oceans and rivers, a dedicated water shader usually looks better than a plain image material.
  - q: Which texture maps matter most for water?
    a: Roughness and normal maps matter most. Low roughness gives the smooth, glossy look, while the normal map adds ripples and droplets. Transmission or refraction settings in your renderer add the see-through quality.
addedAt: 2026-11-30
addedBy: agent
---

Water is hard to fake with a single image, but good PBR materials and textures give you the surface detail: ripples, droplets, wet puddles and damp ground. This page gathers free water materials from the texture sites the server searches, refreshed automatically.

Each card shows its source and licence. Many are CC0, so no credit is needed.

## Using water textures

- **Normal maps do the work:** ripples and droplets come from the normal map. Scroll or blend two copies at different speeds to fake motion.
- **Roughness:** water is smooth, so keep roughness low. Wet surfaces vary from glossy to damp.
- **Transparency:** an image alone does not make glass-like transparency. Enable transmission in Blender, or alpha and refraction in Three.js, Unity or Unreal.
- **Tiling:** check that the material is seamless before you cover a large surface.
- **Resolution:** 1K or 2K is enough for games; use 4K or more for close-up renders.

For realistic reflections, pair the material with a sky or studio HDRI.
