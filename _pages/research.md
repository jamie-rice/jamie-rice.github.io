---
layout: default
permalink: /research/
title: research
heading: Research
subheading: Deep dives into application security, offensive security and AI security.
description: Deep dives into application security, offensive security and AI security.
nav: true
nav_order: 2
nav_requires_category: research # only shown in the menu once a post has "category: research"
pagination:
  enabled: true
  collection: posts
  category: research
  permalink: /page/:num/
  per_page: 10
  sort_field: date
  sort_reverse: true
  trail:
    before: 1
    after: 3
---

{% include post_index.liquid %}
