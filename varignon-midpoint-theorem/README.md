# The Geometry Papers — Varignon's Theorem

A three-chapter, responsive educational website about Pierre Varignon and the geometry of the midpoint parallelogram. Built with plain HTML, CSS and JavaScript: no framework, package installation, backend or build step required.

## Chapters

1. **The Mathematician** (`index.html`) — a short introduction to Pierre Varignon and a compact historical timeline.
2. **The Theorem** (`theorem.html`) — the statement of Varignon's theorem, an interactive quadrilateral that can be reshaped, and a three-step visual proof.
3. **Further Study** (`explore.html`) — additional properties, a coordinate example and a short knowledge check.

## Run locally

Open `index.html` in a browser. For a local web server, run this from the project folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy on Render

This repository includes a `render.yaml` Blueprint for a Render Static Site.

1. Push the project to a GitHub repository.
2. In Render, choose **New → Blueprint** and connect that repository (or choose **New → Static Site** and connect it directly).
3. With the Blueprint, Render reads `render.yaml`. For a manually created Static Site, use the repository root as the publish directory and `echo "No build step required"` as the build command.
4. Deploy. The site is static and does not need environment variables or a server process.

## Publish this folder as a public GitHub repository

If GitHub CLI (`gh`) is installed and authenticated, run the included PowerShell helper from this folder:

```powershell
./publish-to-github.ps1
```

Or do it manually:

```bash
git init
git add .
git commit -m "Create Varignon geometry study site"
gh repo create varignon-midpoint-theorem --public --source=. --remote=origin --push
```

If `gh` is not installed, install GitHub CLI and run `gh auth login` first, or create an empty public repository on GitHub and push this folder using Git.

## Mathematical note

The **triangle midpoint theorem** says that the segment joining the midpoints of two sides of a triangle is parallel to the third side and half its length. **Varignon's theorem** applies this fact to a quadrilateral: joining its four side midpoints in order creates a parallelogram. They are related results, but they are not the same theorem.

For the worked example on chapter 3, the side midpoints are:

- E, midpoint of AB: (4, 1)
- F, midpoint of BC: (9, 5)
- G, midpoint of CD: (4, 7)
- H, midpoint of DA: (−1, 3)

## References

- J. J. O'Connor and E. F. Robertson, [Pierre Varignon (1654–1722)](https://mathshistory.st-andrews.ac.uk/Biographies/Varignon/), MacTutor History of Mathematics, University of St Andrews.
- Peter N. Oliver, [Pierre Varignon and the Parallelogram Theorem](https://old.maa.org/sites/default/files/images/upload_library/46/NCTM/mt2001-Varignon1.pdf), *The Mathematics Teacher*, 2001.
- [Varignon parallelogram](https://encyclopediaofmath.org/wiki/Varignon_parallelogram), Encyclopedia of Mathematics.
- [Varignon's Theorem](https://www.newsroom.hlf-foundation.org/blog/article/theorems-from-theorems/), Heidelberg Laureate Forum Foundation.

The site is an educational summary; the historical dates and theorem statement are drawn from the references above.
