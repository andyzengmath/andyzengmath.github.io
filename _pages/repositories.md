---
layout: default
permalink: /repositories/
title: repositories
description: Andy Zeng’s GitHub projects in AI tooling, mathematical research, and distributed computing.
nav: true
nav_order: 4
---

{% assign directory = site.data.repositories %}
{% assign profile = 'https://github.com/' | append: directory.github_username %}

<article class="repositories">
  <header class="d-flex flex-wrap align-items-center justify-content-between">
    <h1 class="post-title mr-3">{{ page.title }}</h1>
    <a class="repository-profile" href="{{ profile }}" aria-label="{{ directory.github_username }} on GitHub">
      <i class="fa-brands fa-github" aria-hidden="true"></i> {{ directory.github_username }}
    </a>
  </header>
  <nav aria-label="Repository categories">
    {% for category in directory.categories %}
      <a href="#{{ category.title | slugify }}">{{ category.title | escape }}</a>
    {% endfor %}
  </nav>
  {% for category in directory.categories %}
    {% assign category_id = category.title | slugify %}
    <section aria-labelledby="{{ category_id }}">
      <h2 id="{{ category_id }}">
        <i class="ti ti-folder-open" aria-hidden="true"></i> {{ category.title | escape }}
      </h2>
      <dl>
        {% for repo in category.repos %}
          {% include repository/repo.liquid repository=repo profile=profile %}
        {% endfor %}
      </dl>
    </section>
  {% endfor %}
</article>
