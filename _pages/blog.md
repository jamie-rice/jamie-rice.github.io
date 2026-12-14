---
# NOT LIVE YET: change "published: false" to "published: true" when your first post is ready.
published: false
layout: default
permalink: /blog/
title: blog
heading: Blog
subheading: Football and Flat Whites
description: Football and Flat Whites
nav: true
nav_order: 3
nav_requires_category: blog # only shown in the menu once a post has "category: blog"
pagination:
  enabled: true
  collection: posts
  category: blog
  permalink: /page/:num/
  per_page: 10
  sort_field: date
  sort_reverse: true
  trail:
    before: 1
    after: 3
---

{% include post_index.liquid %}
