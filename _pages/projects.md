---
layout: page
title: სკოლები
kicker: სადაც ვასწავლი
permalink: /projects/
---
{%- assign schools = site.projects | where: "kind", "school" -%}
<div class="places">{% for p in schools %}{% include place-card.html p=p %}{% endfor %}</div>
