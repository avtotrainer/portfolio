# ილუსტრაციები

ბლოგის პოსტებისა და სახელმძღვანელოების სურათები კოდით იხატება.

```bash
pip install pillow
python _illustrations/gen.py          # ყველა სურათი
python _illustrations/gen.py nmap     # მხოლოდ ერთი
```

1. `gen.py`-ში ყოველი სურათი ერთი სცენაა: `scenes['posts/nmap'] = svg('net', b, 'nmap')`.
   - `'net'` არის ფერის თემა: `web`, `git`, `net`, `linux`, `env` ან `py`;
   - `b` შეიცავს ფიგურებს (ფანჯარა, ღილაკი, ისარი, ღრუბელი, საქაღალდე...);
   - `'nmap'` არის წარწერა ქვედა მარცხენა კუთხეში.
2. სკრიპტი SVG-ს Chrome-ით ხატავს და შედეგს `assets/images/<posts|guides>/<სახელი>.webp`-ში ინახავს.
3. პოსტის თავში ჩაწერე: `image: "assets/images/posts/<სახელი>.webp"`.

საქაღალდე `_`-ით იწყება, ამიტომ Jekyll მას საიტზე არ აქვეყნებს.
