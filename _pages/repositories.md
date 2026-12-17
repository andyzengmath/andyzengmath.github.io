---
layout: default
permalink: /repositories/
title: code
description: Open-source tools for AI agents and mathematical research by Andy Zeng.
nav: true
nav_order: 4
---

{% assign directory = site.data.repositories %}
{% assign profile = 'https://github.com/' | append: directory.github_username %}
{% assign now = site.time | date: '%s' | plus: 0 %}
{% assign total = 0 %}
{% assign active = 0 %}
{% for category in directory.categories %}
{% for repo in category.repos %}
{% assign total = total | plus: 1 %}
{% assign pushed = repo.pushed | date: '%s' | plus: 0 %}
{% assign age = now | minus: pushed %}
{% if age <= 2592000 %}{% assign active = active | plus: 1 %}{% endif %}
{% endfor %}
{% endfor %}

<article class="code-index" data-repos data-user="{{ directory.github_username }}">
  <header class="code-head">
    <div>
      <h1 class="code-title"><span class="code-prompt" aria-hidden="true">~/</span>{{ page.title }}<span class="code-caret" aria-hidden="true"></span></h1>
      <p class="code-lede">Open-source tools for AI agents and mathematical research.</p>
      <p class="code-stats">
        <span>{{ total }} repos</span>
        <span class="code-stat-live"><span class="code-dot" aria-hidden="true"></span><span data-active-count>{{ active }}</span>&nbsp;active in the last 30 days</span>
      </p>
    </div>
    <a class="code-profile" href="{{ profile }}">
      <i class="fa-brands fa-github" aria-hidden="true"></i> {{ directory.github_username }}
    </a>
  </header>

  <div class="code-filters" data-filters hidden>
    <div class="code-chips" role="group" aria-label="Filter by kind">
      <button type="button" class="code-chip" data-filter="all" aria-pressed="true">All <b>{{ total }}</b></button>
      {% for kind in directory.kinds %}
        {% assign count = 0 %}
        {% for category in directory.categories %}
          {% for repo in category.repos %}
            {% if repo.kinds contains kind.id %}{% assign count = count | plus: 1 %}{% endif %}
          {% endfor %}
        {% endfor %}
        {% if count > 0 and kind.filter != false %}
          <button type="button" class="code-chip" data-filter="{{ kind.id }}" aria-pressed="false"><i class="ti ti-{{ kind.icon }}" aria-hidden="true"></i>{{ kind.plural }} <b>{{ count }}</b></button>
        {% endif %}
      {% endfor %}
    </div>
    <button type="button" class="code-chip code-chip-live" data-active-toggle aria-pressed="false"><span class="code-dot" aria-hidden="true"></span>Active only</button>
    <p class="code-status" role="status" aria-atomic="true" data-repo-status>Showing all {{ total }} repositories</p>
  </div>

{% for category in directory.categories %}
{% assign category_id = category.title | slugify %}

<section class="code-group" data-category aria-labelledby="{{ category_id }}">
<h2 id="{{ category_id }}">
<i class="ti ti-folder" aria-hidden="true"></i><span class="code-path" aria-hidden="true">~/code/</span>{{ category.title | escape }}<span class="code-count">{{ category.repos.size }}<span class="sr-only"> repositories</span></span>
</h2>
<p class="code-caption">{{ category.caption | escape }}</p>
<ul class="code-grid" role="list">
{% for repo in category.repos %}
{% include repository/repo.liquid repository=repo profile=profile kinds=directory.kinds now=now %}
{% endfor %}
</ul>
</section>
{% endfor %}

</article>

<script defer src="{{ '/assets/js/repositories.js' | relative_url | bust_file_cache }}"></script>
