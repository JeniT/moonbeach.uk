---
# An example post with pictures in it. Files starting with an underscore are
# ignored, so this never appears on the site. Copy it, rename it and edit it.
title: "A post with pictures"
date: 2026-12-02
summary: "Shows how to put a picture in a post, with and without a caption."
kind: reflection
tags: [tabletop]
draft: true     # change to false (or delete this line) to publish
---

Put the picture file in `public/blog/` (make the folder the first time), then
point at it with a path starting `/blog/`. Leave `public` out of the path. This
example uses a picture that's already on the site, in `public/art/`.

## A picture on its own

The words in the square brackets describe the picture for people who can't see it.
Say what's in it, not "image of".

![Stone stairways and a raised drawbridge inside a vast vaulted prison.](/art/drawbridge-wide-1200.webp)

## A picture with a caption

For a caption underneath, use this block instead. Leave a blank line above and
below it, and keep the `alt` description and the caption different: the caption
is what everyone reads, the description is for people who can't see the picture.

<figure>
  <img src="/art/drawbridge-wide-1200.webp" alt="Stone stairways and a raised drawbridge inside a vast vaulted prison.">
  <figcaption>Piranesi's The Drawbridge (c.1750), printed in the site's four inks.</figcaption>
</figure>

The text carries on as normal after the picture.
