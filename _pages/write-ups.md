---
layout: default
permalink: /write-ups/
title: write-ups
heading: Write-ups
subheading: Boxes, CTFs and hands-on security challenges.
description: Boxes, CTFs and hands-on security challenges.
nav: true
nav_order: 1
nav_requires_category: write-ups # only shown in the menu once a post has "category: write-ups"
pagination:
  enabled: true
  collection: posts
  category: write-ups
  permalink: /page/:num/
  per_page: 10
  sort_field: date
  sort_reverse: true
  trail:
    before: 1
    after: 3
---

{% include post_index.liquid %}
