# Image placeholders

Scene 2 (the glass photo frame) works fully without any file here — it
shows an elegant glowing placeholder and lets a visitor upload a photo
live in the browser (kept only in memory, never uploaded anywhere).

To ship it with a real photo baked in, add:

| filename    | used for                          |
| ----------- | ---------------------------------- |
| `us.jpg`    | Scene 2 default couple photo       |

and set `defaultSrc` in `src/scenes/Scene2PhotoFrame.jsx` to `/images/us.jpg`.
