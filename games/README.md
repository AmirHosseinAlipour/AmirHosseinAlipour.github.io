# Unity WebGL Builds Directory

Drop exported Unity WebGL game folders here so the portfolio can play them directly inside the project case-study modal.

Expected layout:

```text
games/
  hollow-host/
    index.html
    Build/
    TemplateData/
  welcome-to-sbu/
    index.html
    Build/
    TemplateData/
  land-of-khavaran/
    index.html
    Build/
    TemplateData/
  project-eclipse/
    index.html
    Build/
    TemplateData/
```

Then set `webglUrl` for the matching project in `js/site-data.js`, for example:

```js
webglUrl: "games/hollow-host/index.html"
```

## Unity Build Settings for GitHub Pages

1. Open **File > Build Settings** (or **Build Profiles** in Unity 6), select **WebGL**, and switch platform.
2. In **Player Settings > Publishing Settings**:
   - Set **Compression Format** to **Disabled** (most reliable on GitHub Pages, because GitHub Pages does not serve custom `.br` / `.gz` Content-Encoding headers), **or** enable **Decompression Fallback** if using Gzip.
3. Keep each exported file well under GitHub's **100 MB** hard file limit (GitHub Pages recommends keeping the entire repository under **1 GB**).
4. Commit the folder (with `.nojekyll` in the repo root, already configured here).
