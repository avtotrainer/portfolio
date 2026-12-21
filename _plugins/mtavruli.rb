# მენიუს და სათაურების მხედრული ასოების მთავრულად გადაყვანა აწყობისას.
# ლათინური ტექსტი (Git, Jekyll...) უცვლელი რჩება.
#   - ყველა <h1>…<h6>
#   - ნებისმიერი ელემენტი, რომლის class-შიც არის "mt"
module Mtavruli
  MKHEDRULI = (0x10D0..0x10FA).map { |c| c.chr(Encoding::UTF_8) }.join
  MTAVRULI  = (0x1C90..0x1CBA).map { |c| c.chr(Encoding::UTF_8) }.join

  def self.text(s)
    s.tr(MKHEDRULI, MTAVRULI)
  end

  # მხოლოდ ტექსტს ვცვლით, ტეგებს და ატრიბუტებს — არა
  def self.inner(html)
    html.gsub(/(<[^>]*>)|([^<]+)/) { $1 || text($2) }
  end

  HEADING = %r{(<(h[1-6])\b[^>]*>)(.*?)(</\2>)}m
  MARKED  = %r{(<(\w+)\b[^>]*\bclass="(?:[^"]*\s)?mt(?:\s[^"]*)?"[^>]*>)(.*?)(</\2>)}m

  def self.convert(html)
    html.gsub(HEADING) { "#{$1}#{inner($3)}#{$4}" }
        .gsub(MARKED)  { "#{$1}#{inner($3)}#{$4}" }
  end
end

Jekyll::Hooks.register [:pages, :documents], :post_render do |item|
  next unless item.output_ext == ".html" && item.output
  item.output = Mtavruli.convert(item.output)
end
