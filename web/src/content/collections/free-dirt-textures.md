---
title: Free dirt and mud textures (PBR)
description: Free seamless dirt, soil and mud PBR textures with colour, normal and roughness maps up to 8K, mostly CC0, from Poly Haven, ambientCG and more.
hub: textures
search:
  q: dirt
  types: [material, texture]
  free: true
  exclude: ["Wood Planks", "Wood Plank", "Decal", "Tread Plate", "Surface Imperfection", "Dirt Dust", "isometric", "Wall, grass, rock", "DeadFloor"]
aliases: [dirt texture, mud texture, soil texture, dirt ground pbr]
related: [free-grass-textures, free-gravel-textures, free-sand-textures, free-rock-3d-models]
faq:
  - q: Are dirt textures seamless?
    a: Most PBR dirt and soil materials are published as tileable maps, so they can repeat across terrain. To hide the repetition on large areas, blend two materials with a noise mask or add decals such as puddles and leaves.
  - q: How do I make mud look wet?
    a: Lower the roughness map and raise the specular response where water collects, usually in the dips of the height map. Many mud materials already ship a roughness map that does this, so check the preview before adding your own.
addedAt: 2026-12-07
addedBy: agent
---

Dirt, soil and mud are the base layer of almost every outdoor scene: footpaths, farmland, forest floors, trenches and battlefields. A convincing ground material needs more than a brown photo. It needs fine grain in the normal map, a roughness map that separates dry crumbs from damp patches, and enough variation to avoid an obvious repeating pattern.

The materials on this page come from several texture sites searched at once and are refreshed automatically. Each card shows its source and licence; many are CC0, so they can go into commercial work without credit.

## Choosing a dirt material

- **Dry or wet.** Dry soil has high roughness and soft colour variation. Mud and wet earth are darker and glossier, and often come with a displacement map for puddles and ruts.
- **Resolution.** For games, 1K or 2K colour, normal and roughness maps are usually enough. Go to 4K or 8K only for close-up renders.
- **Terrain use.** In Unity, Unreal and Godot, dirt works well as one layer of a terrain material, blended with grass, gravel or sand using a paint mask.
- **Scale.** Check the real-world size of a tile. Most ground materials cover one to four metres per tile.

In Blender, plug the maps into a Principled BSDF and add the displacement map through a Displacement node. In Three.js, use a MeshStandardMaterial with `map`, `normalMap` and `roughnessMap`, and set `wrapS` and `wrapT` to `RepeatWrapping`.
