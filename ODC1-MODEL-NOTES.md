# ODC-1 web model integration

The website model is at `public/models/odc1.glb` and is loaded by `components/odc-model-canvas.tsx`.

It is a web-focused derivative of the supplied `SkyCloud_ODC1.glb`. The original Blender source remains in `source-model/SkyCloud_ODC1.blend` (legacy source filename).

The web derivative removes the large Earth, atmosphere, and Sun-disc staging geometry because the site renders its own cinematic Earth backdrop. It retains the spacecraft component meshes and their PBR materials. It is approximately 12 MB instead of approximately 92 MB.

The GLB was re-opened with a glTF-capable scene parser after export. It contains 761 geometry nodes and 27 materials. Browser rendering and a complete Next.js production build still need to be tested in the development environment.
