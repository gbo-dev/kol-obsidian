---
tags:
  - carbon/preview
  - photography
---
# The last ferry

*Stockholm archipelago · 16 December · 15:42*

By the time I reached the pier, the snow had turned blue. A **single green light** moved between the islands. I put the camera on the railing, set the shutter to `1/8 s`, and waited for the ferry to cross the gap.

> The first frame caught the boat. The second caught its reflection. In the third, the boat had gone and the water was still drawing it.

==Keep the third frame.== Leave a little more room on the left.

[[#Exposure log]] · [[#Code samples]] · [[#Contact sheet]]

## Exposure log

| Frame | Shutter | ISO | Notes |
| :--- | ---: | ---: | :--- |
| 01 | 1/30 s | 1600 | Sharp bow, noisy sky |
| 02 | 1/8 s | 400 | Broken reflection |
| **03** | **1/2 s** | **100** | **Long green trail** |

> [!tip] On the next trip
> Bring a small tripod. The railing vibrates as soon as the engines reverse.

## Code samples

### TypeScript

This picks the sharpest frame that still has a visible light trail.[^score]

```typescript
type Frame = { id: string; sharpness: number; trail: boolean };

function pickFrame(frames: Frame[]): string {
  // Keep the original sequence intact.
  const candidates = frames.filter(f => f.trail && f.sharpness > 0.6);
  return candidates.sort((a, b) => b.sharpness - a.sharpness)[0]?.id
    ?? "Review by hand";
}
```

### Python

```python
from pathlib import Path

# Print the filenames in capture order.
for index, photo in enumerate(sorted(Path("pier").glob("*.dng")), 1):
    print(f"{index:02d}  {photo.stem}")
```

### JSON

```json
{
  "collection": "Blue hour",
  "selected": [3],
  "location": null,
  "export": true
}
```

### Plain text

```text
03  /  The last ferry
    59° N     18° E
    50 mm     f/4     1/2 s     ISO 100
```

---

## Contact sheet

- [x] Copy originals to the archive
- [x] Compare frames at 100%
- [ ] Print a small proof
  - [ ] Try matte paper
  - [ ] Check the shadow detail under a warm lamp

> [!warning]- Editing notes · click to expand
> The darkest part of the hull disappears against the water. Lift the shadows slightly before printing.
>
> ~~Crop to square.~~ Keep the original 3∶2 ratio.

### Print settings

#### Paper
Natural white, fine grain.

##### Margin
Leave 12 mm around the photograph.

###### Pencil inscription
*The last ferry, Stockholm — 03/12*

---

[About Obsidian callouts](https://obsidian.md/help/callouts) · [[#The last ferry|Back to the top]]

[^score]: The sharpness score runs from zero to one. The final choice is still yours.
