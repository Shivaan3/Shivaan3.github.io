# SHIVAAN.LAB

Personal portfolio. Plain HTML/CSS/JS with no build step.

## Files
| File | What it is |
|---|---|
| `data.js` | **All content.** Edit this to change text, projects, or statuses. |
| `index.html` | Page structure |
| `styles.css` | Lab view (pixel) and Resume view (clean) styles |
| `main.js` | Renders content from `data.js` and handles interactions |
| `pixel.js` | Robot and icon sprites, drawn from text maps |
| `assets/` | Favicon and your resume PDF |

## Common edits
- **Mark something in progress or shipped:** set `status` in `data.js` to `"in-progress"`, `"shipped"`, or `"prototype"`.
- **Show a progress percentage:** set `progress: 70`. Use `null` for an animated "working on it" bar.
- **Now Building board:** edit `nowBuilding` in `data.js`.
- **Link a project to its code:** set `link: "https://github.com/..."`.
- **Resume download button:** put your PDF at `assets/Sharma_Shivaan_Resume.pdf`. The button stays hidden until the file exists.

## Run locally
```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Shareable links
- `shivaansharma.com/?view=resume` opens straight into the clean Resume view.
- `shivaansharma.com/?view=lab` forces the pixel lab view.

## Deploy (GitHub Pages, free)
1. Create a GitHub repo and push these files to it.
2. In the repo, open **Settings → Pages**, choose **Deploy from a branch**, then `main` / root.
3. For a custom domain, enter it in the Pages settings, then add the DNS records GitHub shows you at your registrar.
