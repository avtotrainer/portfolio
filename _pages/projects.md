---
layout: page
title: სკოლები და კლუბები
kicker: სადაც ვასწავლი
permalink: /projects/
---
{%- assign schools = site.projects | where: "kind", "school" -%}
{%- assign clubs = site.projects | where: "kind", "club" -%}
<section class="group"><h2>სკოლები</h2><div class="places">{% for p in schools %}{% include place-card.html p=p %}{% endfor %}</div></section>
<section class="group"><h2>კლუბები</h2><div class="places">{% for p in clubs %}{% include place-card.html p=p %}{% endfor %}</div></section>
