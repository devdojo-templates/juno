# Juno

<img src="./thumbnail.png" style="width:100%; height:auto" />

The Juno template for DevDojo.

A quiet personal site for someone who writes: an oversized serif voice on warm paper, hairline-ruled lists of writing and projects, and a Now page.

Six pages: Home, Writing, Post, Projects, About and Now.

It is written in the HTML syntax of
[DevDojo Framework](https://github.com/thedevdojo/framework).

## What is in it

```
public/              served as it is: images, js, favicon.png
src/
  pages/             one file for each page
    writing/[writings.slug].html    one page for each entry of writings
  components/
    layouts/main.html              the page frame: head, nav, footer
    layouts/post.html              another page frame
    sections/                      the sections pages are made of
    footer.html, nav.html          parts every page shares
  data/
    site.json                      the site's name, navigation and settings
    collections/*.json             nowItems, projects, timeline, writings
  css/site.css       the theme: colours, type and motion
  design.md          the design notes
template.json        how DevDojo lists the template
thumbnail.png        the picture DevDojo shows for it
```

A section is a file in `src/components/sections/`. It names what it takes in
`<Props />`, and the `.yml` beside it says how DevDojo's editor shows those
fields.

## Running it

With the `devdojo` command from DevDojo Framework:

```bash
devdojo serve
```

serves the site at `http://localhost:8000` and reloads the page as you edit.

```bash
devdojo lint .
```

checks every page and prints anything that does not compile.
