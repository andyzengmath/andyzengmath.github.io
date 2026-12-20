---
layout: page
permalink: /publications/
title: Research
description: Publications, preprints and working manuscripts, organized by subject.
nav: true
nav_order: 2
scholar:
  group_by: year
  group_order: descending
  bibliography_group_tag: h3
---

<div class="research-tools">
  {% include bib_search.liquid %}
  <a href="#working-manuscripts">Jump to working manuscripts</a>
</div>

{% capture research_publications %}

<section class="research-subject" aria-labelledby="foliations">
  <h2 id="foliations">Foliations, Higher Holonomy &amp; Characteristic Classes</h2>
  {% bibliography --query @*[research_area=foliations] %}
</section>

<section class="research-subject" aria-labelledby="higher-geometry">
  <h2 id="higher-geometry">Higher, Derived &amp; Smooth Geometry</h2>
  {% bibliography --query @*[research_area=higher-geometry] %}
</section>

<section class="research-subject" aria-labelledby="noncommutative-physics">
  <h2 id="noncommutative-physics">Noncommutative Geometry &amp; Mathematical Physics</h2>
  {% bibliography --query @*[research_area=noncommutative-physics] %}
</section>

<section class="research-subject" aria-labelledby="numerical-analysis">
  <h2 id="numerical-analysis">Numerical Analysis &amp; Differential Equations</h2>
  {% bibliography --query @*[research_area=numerical-analysis] %}
</section>

<section class="research-subject" aria-labelledby="language-models">
  <h2 id="language-models">Language Models &amp; Evaluation</h2>
  {% bibliography --query @*[research_area=language-models] %}
</section>

<section class="research-subject" aria-labelledby="applied-ai">
  <h2 id="applied-ai">AI for Science, Engineering &amp; Finance</h2>
  {% bibliography --query @*[research_area=applied-ai] %}
</section>

<section class="research-subject manuscripts" aria-labelledby="working-manuscripts">
  <h2 id="working-manuscripts">Working manuscripts <span>(pre-arXiv)</span></h2>
  <p>These drafts are not yet publicly available on arXiv. If you cite one, please include the version date shown below.</p>
  {% bibliography --query @*[research_area=working-manuscripts] --group_by subject --group_order ascending --template manuscript %}
</section>
{% endcapture %}

<div class="publications research-publications">
  {{ research_publications | number_publications }}
</div>
