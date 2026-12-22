---
layout: page
title: სკოლები
kicker: სადაც ვასწავლი
lead: სკოლები, სადაც ვასწავლი, და ჩემი გეგმები თითოეულისთვის.
permalink: /projects/
published: false
---
{%- assign schools = site.projects | where: "kind", "school" -%}
{% include card-grid.html docs=schools more="დეტალურად" %}
