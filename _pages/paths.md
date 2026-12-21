---
layout: page
title: სწავლის გზები
kicker: სწავლა
lead: სტატიები, დალაგებული ისე, რომ ერთი მეორეს აგრძელებდეს. აირჩიე გზა და მიჰყევი ნაბიჯ-ნაბიჯ — ყოველი სტატიის ბოლოს „შემდეგი ნაბიჯი“ გელოდება.
permalink: /paths/
---
{%- assign docs = site.documents -%}
<div class="paths">
{%- for p in site.data.paths %}
  <section class="card pathcard{% if forloop.first %} pathcard--main{% endif %}" id="{{ p.id }}">
    <header class="pathcard__head">
      <span class="pathcard__glyph" aria-hidden="true">{{ p.glyph | escape }}</span>
      <div>
        <span class="meta"><span class="level level--{{ p.level }}">{{ p.level }}</span><span>{{ p.steps.size }} ნაბიჯი</span></span>
        <h2>{{ p.title }}</h2>
        <p class="muted">{{ p.desc }}</p>
      </div>
    </header>
    <ol class="pathcard__steps">
      {%- for s in p.steps %}
      {%- assign d = docs | where: "url", s.url | first %}
      <li>
        <a href="{{ s.url | relative_url }}">
          <span class="pathcard__n">{{ forloop.index | prepend: '0' | slice: -2, 2 }}</span>
          <span class="pathcard__t"><strong class="mt">{{ s.title }}</strong>{% if d.goal %}<span class="muted">{{ d.goal }}</span>{% endif %}</span>
          {%- if d.level %}<span class="level level--{{ d.level }}">{{ d.level }}</span>{% endif %}
        </a>
      </li>
      {%- endfor %}
    </ol>
    <a class="btn btn--primary" href="{{ p.steps.first.url | relative_url }}">დაწყება {% include icon.html name="arrow" %}</a>
  </section>
{%- endfor %}
</div>
