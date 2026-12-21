---
layout: page
title: სახელმძღვანელოები
kicker: სწავლა
lead: სტატიები და ინსტრუქციები თემების მიხედვით.
permalink: /articles/
---
{%- assign all = site.articles | concat: site.python | concat: site.linux | concat: site.envi | where_exp: "d", "d.index != false" -%}
{%- assign n_art = site.articles | where_exp: "d", "d.index != false" | size -%}
{%- assign n_py = site.python | where_exp: "d", "d.index != false" | size -%}
{%- assign n_lx = site.linux | where_exp: "d", "d.index != false" | size -%}
{%- assign n_en = site.envi | where_exp: "d", "d.index != false" | size -%}
<div class="filters" role="group" aria-label="განყოფილების მიხედვით">
  <button type="button" class="chip-btn mt" aria-pressed="true" data-filter="">ყველა <span>{{ all.size }}</span></button>
  <button type="button" class="chip-btn mt" aria-pressed="false" data-filter="სტატია">სტატიები <span>{{ n_art }}</span></button>
  <button type="button" class="chip-btn mt" aria-pressed="false" data-filter="პითონი">პითონი <span>{{ n_py }}</span></button>
  <button type="button" class="chip-btn mt" aria-pressed="false" data-filter="ლინუქსი">ლინუქსი <span>{{ n_lx }}</span></button>
  <button type="button" class="chip-btn mt" aria-pressed="false" data-filter="გარემო">გარემო <span>{{ n_en }}</span></button>
</div>
{% include card-grid.html docs=all %}
<p class="muted filters-empty" hidden>ამ განყოფილებაში ჯერ არაფერია.</p>
