# სწავლის შიგთავსი step.din.ge-ზე გადავიდა (2026-12-23).
# _data/moved.yml-ის ყოველი მისამართისთვის იქმნება პატარა გვერდი, რომელიც
# მკითხველს step.din.ge-ს იმავე გვერდზე გადაიყვანს (canonical + meta refresh + JS).
# სიაში არმყოფ მისამართებს 404.html-ის სკრიპტი იჭერს.
module Moved
  class Page < Jekyll::PageWithoutAFile
    def initialize(site, path, url)
      dir = path.end_with?("/") ? path : File.dirname(path)
      name = path.end_with?("/") ? "index.html" : File.basename(path)
      super(site, site.source, dir, name)
      self.content = <<~HTML
        <!DOCTYPE html>
        <html lang="ka">
        <head>
          <meta charset="utf-8">
          <title>გვერდი გადავიდა</title>
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <meta name="robots" content="noindex">
          <link rel="canonical" href="#{url}">
          <meta http-equiv="refresh" content="0; url=#{url}">
          <script>location.replace(#{url.to_json} + location.search + location.hash)</script>
        </head>
        <body style="font-family:system-ui,sans-serif;padding:40px">
          <p>ეს გვერდი გადავიდა: <a href="#{url}">#{url.sub(%r{\Ahttps://}, "")}</a></p>
        </body>
        </html>
      HTML
      self.data = { "layout" => nil, "sitemap" => false }
    end
  end

  class Generator < Jekyll::Generator
    safe true
    def generate(site)
      target = site.config["moved_to"].to_s.chomp("/")
      return if target.empty?
      own = site.config["url"].to_s.chomp("/")
      Array(site.data["moved"]).each do |item|
        if item.is_a?(Hash) # { from, to } — ამავე საიტის სხვა გვერდი
          site.pages << Page.new(site, item["from"].to_s, own + item["to"].to_s)
        else
          path = item.to_s
          site.pages << Page.new(site, path, target + path)
        end
      end
    end
  end
end
