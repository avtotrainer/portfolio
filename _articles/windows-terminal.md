---
layout: post
title: Windows-ის ტერმინალი — შედარება Linux-თან
description: cmd, PowerShell და Linux-ის ბრძანებები გვერდიგვერდ
image: "assets/images/guides/windows-terminal.webp"
level: დამწყები
needs: "Windows 10 ან 11 და წინა ნაბიჯის, ტერმინალის პირველი ბრძანებების, ცოდნა"
goal: "იგივე საქმე გააკეთო Windows-ის ტერმინალში და იცოდე, რით განსხვავდება ის Linux-ისგან"
---

[წინა ნაბიჯში](/linux/terminal/) Linux-ის ტერმინალი ისწავლე. სკოლაში კი ალბათ Windows-ის კომპიუტერები დგას. კარგი ამბავი ისაა, რომ იდეა იგივეა: საქაღალდეები, ფაილები, ბრძანებები. განსხვავდება სახელები და რამდენიმე წესი. ეს სტატია ორივე სამყაროს გვერდიგვერდ აჩვენებს.

## ᲡᲐᲛᲘ ᲡᲐᲮᲔᲚᲘ, ᲠᲝᲛᲔᲚᲘᲪ ᲐᲠ ᲣᲜᲓᲐ ᲐᲒᲔᲠᲘᲝᲡ

| სახელი | რა არის | როდის ჩნდება |
|---|---|---|
| **Command Prompt** (`cmd`) | ძველი გარსი, MS-DOS-ის მემკვიდრე | 1981 (MS-DOS) |
| **PowerShell** | თანამედროვე გარსი და პროგრამირების ენა | 2006 |
| **Windows Terminal** | ფანჯარა, რომელშიც ზემოთ ჩამოთვლილი გარსები (და სხვებიც) იხსნება ჩანართებად | 2019; Windows 11-ში ნაგულისხმევია |

ანუ Windows Terminal „ეკრანია“, cmd და PowerShell კი პროგრამები, რომლებიც მასში მუშაობს. Linux-შიც ასეა: ტერმინალის ფანჯარა ცალკეა, გარსი (bash, zsh) ცალკე.

**სად ვიპოვო:** დააჭირე **Win + X** და აირჩიე **Terminal**. ან Start-ში აკრიფე `terminal`. თუ ხაზის დასაწყისში წერია `PS C:\Users\luka>`, PowerShell-ში ხარ: `PS` სწორედ ამას ნიშნავს. თუ მხოლოდ `C:\Users\luka>` წერია, cmd-ში ხარ.

## ᲡᲐᲘᲓᲐᲜ ᲛᲝᲕᲘᲓᲐ ᲔᲡ ᲑᲠᲫᲐᲜᲔᲑᲔᲑᲘ

1981 წელს IBM-ის პირველ პერსონალურ კომპიუტერზე Microsoft-ის **MS-DOS** დაიდგა. მისი ბრძანებები (`dir`, `copy`, `del`, `type`, `ren`) უფრო ძველი სისტემიდან, **CP/M**-დან მოდიოდა. Unix-ს ის არ ჰგავდა, ამიტომ Windows-სა და Linux-ს დღემდე სხვადასხვა ბრძანებები აქვთ. cmd ამ DOS-ის პირდაპირი მემკვიდრეა.

იქიდანაა ორი უცნაურობაც:
- **დისკის ასოები.** `A:` და `B:` დისკეტის დისკწამყვანებს ეკავათ, ამიტომ მყარი დისკი `C:` გახდა. ის დღემდე ასეა.
- **უკუდახრილი ხაზი `\`.** DOS-ში `/` უკვე ბრძანების პარამეტრებისთვის იყო დაკავებული (`dir /w`). ამიტომ საქაღალდეების გამოსაყოფად `\` აირჩიეს. Linux-ში კი მისამართი `/`-ით იწერება.

2006 წელს Microsoft-მა **PowerShell** გამოუშვა. ის თავიდან დაიწერა, სისტემების ადმინისტრატორებისთვის. Linux-იდან გადმოსულებს რომ გაუადვილდეთ, PowerShell-ში ნაცნობი სახელებიც მუშაობს: `ls`, `cd`, `cp`, `mv`, `rm`, `cat`, `pwd`. ეს **ფსევდონიმებია** (alias), ანუ PowerShell-ის საკუთარი ბრძანებების მეორე სახელები.

## ᲑᲠᲫᲐᲜᲔᲑᲔᲑᲘ ᲒᲕᲔᲠᲓᲘᲒᲕᲔᲠᲓ

| რა მინდა | Linux (bash) | cmd | PowerShell |
|---|---|---|---|
| სად ვარ | `pwd` | `cd` | `Get-Location` (`pwd`) |
| რა არის აქ | `ls` | `dir` | `Get-ChildItem` (`ls`, `dir`) |
| დამალულიც | `ls -a` | `dir /a` | `Get-ChildItem -Force` |
| საქაღალდეში შესვლა | `cd school` | `cd school` | `Set-Location school` (`cd`) |
| ახალი საქაღალდე | `mkdir school` | `mkdir school` | `mkdir school` |
| ცარიელი ფაილი | `touch a.txt` | `type nul > a.txt` | `New-Item a.txt` |
| ასლი | `cp a.txt b.txt` | `copy a.txt b.txt` | `Copy-Item` (`cp`) |
| გადატანა | `mv a.txt dir/` | `move a.txt dir` | `Move-Item` (`mv`) |
| გადარქმევა | `mv a.txt b.txt` | `ren a.txt b.txt` | `Rename-Item a.txt b.txt` |
| ფაილის წაშლა | `rm a.txt` | `del a.txt` | `Remove-Item` (`rm`) |
| საქაღალდის წაშლა | `rm -r dir` | `rmdir /s dir` | `Remove-Item -Recurse dir` |
| შიგთავსის ნახვა | `cat a.txt` | `type a.txt` | `Get-Content` (`cat`) |
| ტექსტის ძებნა | `grep სიტყვა a.txt` | `findstr სიტყვა a.txt` | `Select-String სიტყვა a.txt` |
| ეკრანის გასუფთავება | `clear` | `cls` | `Clear-Host` (`cls`, `clear`) |
| დახმარება | `man ls`, `ls --help` | `help dir`, `dir /?` | `Get-Help Get-ChildItem` |
| სად არის პროგრამა | `which python` | `where python` | `Get-Command python` |
| ადმინისტრატორად | `sudo ...` | „Run as administrator“ | „Run as administrator“ |

ფრჩხილებში PowerShell-ის ფსევდონიმებია: მათ აკრეფა მოკლედაც შეიძლება. Windows 11-ის ახალ ვერსიებში `sudo`-ც გაჩნდა: ის Settings → System → For developers-ში ირთვება.

## POWERSHELL-ᲘᲡ ᲚᲔᲥᲡᲘᲙᲝᲜᲘ

Linux-ის ბრძანებები შემოკლებებია (`cd` — **c**hange **d**irectory). PowerShell-ში კი ყველა ბრძანება ერთ წესს მიჰყვება: **ზმნა-არსებითი** (Verb-Noun), სრული ინგლისური სიტყვებით. ერთხელ თუ ზმნებს ისწავლი, უცნობ ბრძანებასაც გამოიცნობ.

| ზმნა | ნიშნავს | მაგალითი |
|---|---|---|
| `Get-` | მიიღე, მაჩვენე | `Get-Content` — შიგთავსი მაჩვენე |
| `Set-` | დააყენე, შეცვალე | `Set-Location` — ადგილი შეცვალე |
| `New-` | შექმენი | `New-Item` — ახალი ელემენტი |
| `Remove-` | წაშალე | `Remove-Item` — ელემენტი წაშალე |
| `Copy-`, `Move-`, `Rename-` | დააკოპირე, გადაიტანე, გადაარქვი | `Copy-Item` |
| `Select-` | ამოარჩიე | `Select-String` — ამოარჩიე ტექსტი |
| `Clear-` | გაასუფთავე | `Clear-Host` — გაასუფთავე ეკრანი |

ორი სიტყვა, რაც თავიდან უცნაურია:
- **Item** — „ელემენტი“, ანუ ფაილი ან საქაღალდე, ორივე ერთად.
- **ChildItem** — „შვილი ელემენტი“, ანუ ის, რაც საქაღალდის შიგნითაა. `Get-ChildItem` = „მაჩვენე საქაღალდის შვილები“.

cmd-ის სახელებიც ინგლისურია: `dir` — **dir**ectory, `del` — **del**ete, `ren` — **ren**ame, `cls` — **cl**ear **s**creen, `type` — „აკრიფე ეკრანზე“.

## ᲠᲘᲗ ᲒᲐᲜᲡᲮᲕᲐᲕᲓᲔᲑᲐ ᲙᲘᲓᲔᲕ

| | Linux | Windows |
|---|---|---|
| მისამართი | `/home/luka/school` | `C:\Users\luka\school` |
| დიდი და პატარა ასო | `School` ≠ `school` | `School` = `school` |
| მთავარი საქაღალდე | `~` ან `$HOME` | PowerShell: `~` ან `$HOME`; cmd: `%USERPROFILE%` |
| პარამეტრები | `-a`, `--help` | cmd: `/a`, `/?`; PowerShell: `-Force`, `-Recurse` |
| რას გადასცემს <code>&#124;</code> | ტექსტს | PowerShell: **ობიექტებს** |

ბოლო სტრიქონი PowerShell-ის მთავარი ძალაა. Linux-ში ბრძანებები ერთმანეთს ტექსტს უგზავნის. PowerShell-ში კი ფაილი „ობიექტია“, რომელსაც თვისებები აქვს: სახელი, ზომა, თარიღი. ამიტომ შეგიძლია პირდაპირ თქვა, „დაალაგე ზომით“:

```powershell
Get-ChildItem | Sort-Object Length -Descending
```

PowerShell-ი მისამართში `/`-საც იღებს: `cd C:/Users` მუშაობს.

## ᲠᲝᲛᲔᲚᲘ ᲒᲐᲛᲝᲕᲘᲧᲔᲜᲝ?

- **ამ საიტის სახელმძღვანელოებისთვის** გამოიყენე **Git Bash**. ის [Git-თან](https://git-scm.com) ერთად დგება და მასში Linux-ის ბრძანებები მუშაობს. სხვა გზა **WSL**-ია: ნამდვილი Linux Windows-ის შიგნით, `wsl --install` ბრძანებით.
- **Windows-ის მართვისთვის** (პარამეტრები, პროგრამები, ქსელი) გამოიყენე **PowerShell**.
- **cmd** ძველ ინსტრუქციებში შეგხვდება. ახალი საქმე მასში აღარ დაიწყო.

## ᲡᲪᲐᲓᲔ ᲗᲐᲕᲐᲓ

წინა სტატიის ამოცანა, ოღონდ ახლა **PowerShell**-ში:
1. მთავარ საქაღალდეში შექმენი `school`, მასში კი `math` და `informatics`;
2. `informatics`-ში შექმენი ფაილი `homework.txt`;
3. გადაიტანე ის `math`-ში და გადაარქვი `task1.txt`;
4. ნახე შედეგი ყველა ქვესაქაღალდიანად.

<details>
<summary>ნახე ერთ-ერთი სწორი პასუხი</summary>
<pre><code>cd ~
mkdir school/math, school/informatics
New-Item school/informatics/homework.txt
Move-Item school/informatics/homework.txt school/math/task1.txt
Get-ChildItem school -Recurse
</code></pre>
<p>PowerShell-ის <code>mkdir</code> რამდენიმე საქაღალდეს მძიმით გამოყოფილს იღებს და საჭირო „მშობელს“ (<code>school</code>) თავად ქმნის, Linux-ის <code>-p</code>-ს გარეშე. <code>-Recurse</code> Linux-ის <code>-R</code>-ს შეესაბამება.</p>
</details>

**ჭკვიანებისთვის:** იპოვე შენს `Downloads` საქაღალდეში სამი ყველაზე დიდი ფაილი. მინიშნება: `Sort-Object` და `Select-Object -First 3`.

<details>
<summary>ნახე ამოხსნა</summary>
<pre><code>Get-ChildItem ~/Downloads -File | Sort-Object Length -Descending | Select-Object -First 3 Name, Length
</code></pre>
<p>ყოველი <code>|</code> წინა ბრძანების <strong>ობიექტებს</strong> გადასცემს შემდეგს, ამიტომ <code>Length</code> (ზომა ბაიტებში) პირდაპირ გამოიყენება. Linux-ში მსგავსი რამ ასე იწერება: <code>ls -S ~/Downloads | head -3</code>. იქ <code>ls</code> თავად ალაგებს ზომით, <code>head</code> კი ტექსტის პირველ სამ ხაზს იღებს.</p>
</details>

## ᲮᲨᲘᲠᲘ ᲨᲔᲪᲓᲝᲛᲔᲑᲘ

- **`ls -la` PowerShell-ში შეცდომას აგდებს** — `ls` აქ მხოლოდ სახელია, Linux-ის პარამეტრები მას არ ესმის. დაწერე `ls -Force`.
- **`rm -rf school` არ მუშაობს** — PowerShell-ში: `rm -Recurse -Force school`. ფრთხილად: ესეც სანაგვე ყუთის გარეშე შლის.
- **`running scripts is disabled on this system`** — Windows ნაგულისხმევად კრძალავს `.ps1` სკრიპტების გაშვებას. საკუთარი სკრიპტებისთვის ერთხელ გაუშვი `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.
- **`cd Program Files` ვერ პოულობს** — ჰარის გამო ორ სიტყვად იკითხება. დაწერე `cd "C:\Program Files"`.
- **cmd-ის ინსტრუქცია PowerShell-ში არ მუშაობს** (ან პირიქით). მაგალითად, `type nul > a.txt` და `%USERPROFILE%` cmd-ის ჩანაწერებია. შეხედე ხაზის დასაწყისს: `PS` თუ წერია, PowerShell-ში ხარ.

## ᲨᲔᲛᲓᲔᲒᲘ ᲜᲐᲑᲘᲯᲘ

ახლა ორივე სამყარო იცი. დავუბრუნდეთ Linux-ს და ტერმინალი უფრო მოსახერხებელი გავხადოთ: [ZSH და oh-my-zsh](/articles/szh/).
