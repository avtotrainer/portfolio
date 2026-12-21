---
layout: post
title: Jekyll
tags: [ვებ]
image: "assets/images/posts/local-jekyll.webp"
level: საშუალო
needs: "Linux (Manjaro/Arch) და ტერმინალი"
goal: "საიტის ნახვა შენს კომპიუტერზე, გამოქვეყნებამდე"
---

საიტის ლოკალში დასაწერად საჭიროა Jekyll-ის ლოკალურად ინსტალაცია.

## Jekyll-ის ინსტალაცია

ჩემი ოპერაციული სისტემა არის Linux-ი, კერძოდ Manjaro-Sway, ამიტომ ინსტრუცქციაც ჩემს სისტემას ეხება

Jekyll-ი დაწერილია Ruby-ზე, ამიტომ გვჭირდება მისი ინსტალაცია:

```
sudo pacman -Syu ruby
```
შემდეგ საჭირო პაკეტებიც:

```
sudo pacman -S base-devel libffi libyaml openssl zlib
```

შემდეგ შესაბამისი gem-ები, გვჭირება Jekyll და Bundler:

```
gem install jekyll bundler
```

შემდეგ გვჭიდება path-ები Ruby-სთვის(მე მაქვს zsh):

```
echo 'export GEM_HOME="$(ruby -e "puts Gem.user_dir")"' >> ~/.zshrc
```
ცალცალკე მოვიყვან იმისავის, რომ კოპირება იყოს უფრო მოხერხბული:

```
echo 'export PATH="$PATH:$GEM_HOME/bin"' >> ~/.zshrc

```

ყველაფერ ამას წავაკითხებთ:

```
source ~/.zshrc
```

ესაა სულ, ამის მერე უკვე პროექტის საქაღალდეში:

```
bundle install
```

საბოლოოდ:

```
bundle exec jekyll serve
```

თუ ეს ბრძანება დასრულდა შეცდომით, სავარაუდოდ რომელიმე gem-ს ვერ პოულობს და მათი ინსტალაცია უნდა მივუთითოთ ლოკალში, ეს ხდება `Gemfile`-ში მითითებით. ჩემს შემთხვევაში ეს ორი პაკეტია:

```
gem "webrick", "~> 1.7"
gem "json", "~> 2.5.1"
```

შეცდომის შეტყობინებაში გაიგებთ, რომელ პაკეტს ვერ პოულობს და იმ პაკეტს მიუტითებთ ლეკალში და გაამეორებთ მაღლითა ორ ბრძანებას:

```
bundle install
bundle exec jekyll serve
```

## ᲮᲨᲘᲠᲘ ᲨᲔᲪᲓᲝᲛᲔᲑᲘ

- **`bundle: command not found`** — PATH ჯერ არ განახლებულა. გაუშვი `source ~/.zshrc` ან გახსენი ახალი ტერმინალი.
- **`cannot load such file -- webrick`** — Ruby 3-ს webrick აღარ მოყვება: `bundle add webrick`.
- **`Address already in use`** — 4000 პორტი დაკავებულია, ალბათ სხვა ტერმინალში უკვე გაშვებულია Jekyll. გამოიყენე სხვა პორტი: `bundle exec jekyll serve --port 4001`.
