---
title: "From Paper to Screen: Computer Kai Typefaces of Hong Kong and Taiwan"
date: 2026-12-13
category: Tech
tags:
  - Typography
  - Chinese typesetting
  - Glyph standards
description: Tracing where the computer Kai typefaces of Hong Kong and Taiwan come from — from the MOE standard Kai and the CNS 11643 Kai to Free HK Kai and the Arphic open source family — and how glyph standards and licences differ.
---

# From Paper to Screen: Computer Kai Typefaces of Hong Kong and Taiwan

Kai is one of the principal scripts of Chinese calligraphy. It emerged in the late Han, developed through Wei and Jin, and matured under Sui and Tang. With distinct strokes, strict structure and upright forms, it has long carried the work of handwriting, basic education and cultural transmission. Once computers arrived, that calligraphic script had to become a digital typeface, and today it sits in documents, textbooks, web pages and digital archives.

Because mainland China, the Hong Kong SAR and Taiwan province developed different education systems, printing habits and glyph standards, each ended up with its own family of computer Kai typefaces. Three of the best known are the MOE standard Kai and the CNS 11643 Kai from Taiwan, and Free HK Kai from Hong Kong.

![From paper to screen](/blog-images/kai-fonts/en-cover.png)

*Figure 1: Moving Kai from paper to a screen takes tracing, outline work, encoding and rendering.*

## 1. Kai Typefaces from Taiwan Province

### 1.1 MOE Standard Kai (TW-MOE-Std-Kai)

The MOE Standard Kai (教育部標準楷書) was released by Taiwan's education authority to standardise glyphs for schools and handwriting instruction.

It insists on consistency of strokes, components and character structure with the teaching standard, and keeps the entry, exit and motion of a brush stroke. The overall tone is formal, restrained and plainly pedagogical.

Its main uses are school textbooks, copybooks, stroke-order teaching, traditional-culture publishing and document layout.

Version 5.1 covers 13,084 characters and is licensed CC BY-ND (attribution, no derivatives). It is built on Taiwan's traditional-character standard and is not designed for simplified Chinese.

### 1.2 CNS 11643 Kai (TW-Kai)

The CNS 11643 Kai belongs to the CNS 11643 Chinese standard interchange code project, one of Taiwan's main investments in Chinese-language computing.

Where the MOE font serves schools, the CNS 11643 Kai serves coverage and information processing. It was built to solve the input, display and interchange of rare characters, characters used in personal names, variant forms and other unusual glyphs.

The project also publishes a Song face and data for encoding, readings, radicals and stroke order.

It can be used under either the Open Government Data licence or SIL OFL 1.1, which makes it useful for further development: software, electronic publishing, digitisation of classical texts and character databases.

### 1.3 Arphic PL KaitiM GB and Big5

In 1999 Arphic Technology in Taiwan released four Chinese typefaces, two of them Kai, to support Linux and free software:

- AR PL KaitiM GB, for simplified Chinese.
- AR PL KaitiM Big5, for traditional Chinese.

They shipped under the Arphic Public License and carried early Linux Chinese environments, open-source software and cross-platform Chinese typesetting for years.

AR PL KaitiM GB is a traditional computer Kai developed in Taiwan and explicitly aimed at simplified Chinese, with a fairly faithful Kai style. If you want a simplified-Chinese Kai with a Taiwan design lineage, it is the one to look at.

### 1.4 Iansui (芫荽)

Iansui is a learning-oriented typeface built by independent developers in Taiwan on top of the Japanese open-source font Klee One.

It blends modern digital design with handwritten Kai and adjusts the glyphs against Taiwanese textbook forms. Compared with the formal standard Kai it reads lighter and more relaxed, which suits modern web pages, reading apps and cultural design work.

It is licensed SIL OFL 1.1.

## 2. Kai Typefaces from the Hong Kong SAR

### 2.1 Establishing a Hong Kong Glyph Standard

Hong Kong has long used traditional characters, but stroke details, component structure and writing habits differ somewhat from Taiwan's.

Most early computer Chinese fonts came from the mainland or from Taiwan, so some characters appeared on screen in forms that did not match what Hong Kong primary and secondary textbooks taught.

To fix that, in 2002 the Hong Kong SAR government worked with the Chinese Language Interface Advisory Committee to publish the Reference Guide on Hong Kong Computer Chinese Kai Glyphs and the corresponding guide for Song (print) glyphs, giving type designers a technical reference.

The guides aim to encourage fonts that follow Hong Kong writing conventions. They do not restrict everyday handwriting or artistic styles.

### 2.2 Free HK Kai

Free HK Kai is an openly licensed typeface built by Hong Kong developers and volunteers.

It takes the TW-Kai from Taiwan as its base and revises the glyphs against the Education Bureau's List of Common Characters used in Hong Kong schools, so the forms match local teaching.

Version 1.02 shipped on 13 January 2017, covering the 4,762 characters of the list, under CC BY 4.0. It is a good example of technical sharing across Hong Kong and Taiwan in Chinese-language computing.

## 3. A Simplified-and-Traditional Open Kai: AR PL UKai

As Unicode spread, the Arphic Kai fonts that had been split between the GB and Big5 encodings were merged by the open-source community into one Unicode family: **AR PL UKai**.

It comes in four variants:

| Font | Glyph variant |
| --- | --- |
| AR PL UKai CN | Mainland China |
| AR PL UKai HK | Hong Kong |
| AR PL UKai TW | Taiwan |
| AR PL UKai TW MBE | Taiwan, plus extended bopomofo |

Each variant adjusts the locally conventional forms while sharing one Kai design. That makes the family practical for cross-platform software, mixed simplified and traditional text, and multi-region localisation.

## 4. Why the Same Character Looks Different

Regional differences in Chinese characters are not only about simplified versus traditional. Two characters can share a Unicode code point and still show different strokes and structures in different fonts.

In characters or components such as 骨, 直, 令, 雨, 角 and 辶, regional standards may treat stroke direction, stroke joining and component shape differently.

That is the result of decades of writing habit, printing technology and education standards. Unicode solves character encoding; the actual glyph still comes from the font and the typesetting system.

So when you choose a computer Kai, you are weighing three things at once: how many characters it covers, which regional glyph standard it follows, and how it looks.

![Three dimensions when choosing a Kai](/blog-images/kai-fonts/en-dimensions.png)

*Figure 2: Coverage, regional glyphs and style are the three axes people weigh most often.*

## 5. The Family at a Glance

Put together, the typefaces above trace three lineages: Taiwan's education standard and full character database, Hong Kong's teaching-oriented revision of the latter, and Arphic's open Kai consolidated for the Unicode era.

![Lineage of the typefaces](/blog-images/kai-fonts/en-lineage.png)

*Figure 3: Where each typeface comes from.*

| Typeface | Origin | Traits | Licence |
| --- | --- | --- | --- |
| MOE Standard Kai | Taiwan province | standard teaching Kai | CC BY-ND |
| CNS 11643 Kai | Taiwan province | large character set, classic Kai | OFL 1.1 and others |
| AR PL KaitiM GB | Taiwan province | simplified Chinese Kai | Arphic Public License |
| AR PL KaitiM Big5 | Taiwan province | traditional Chinese Kai | Arphic Public License |
| Iansui | Taiwan province | modern handwritten Kai | OFL 1.1 |
| Free HK Kai | Hong Kong SAR | Hong Kong teaching forms | CC BY 4.0 |
| AR PL UKai | open-source community | multi-region glyph support | Arphic Public License |

All of them can be obtained publicly, but free use, commercial use, modification and redistribution are licensed on different terms. The licence files published by each project are what actually apply.

## 6. From Paper to Screen: How a Typeface Gets Made

Turning a calligraphic script into a font that renders on screen takes several stages. Someone writes the character forms to the teaching or writing standard. The ink is scanned or traced into bitmaps and proofread character by character. The brush edges are converted into Bézier outlines so the shapes stay smooth when scaled. Each glyph is assigned a Unicode code point and packed into a font file. Only then does the layout engine rasterise the outlines and paint them on the display.

That process explains why computer Kai fonts carry the marks of their era. Early fonts were constrained by how glyphs were captured and how much storage was available, and the character sets were split between GB and Big5. The CNS 11643 project later filled in the rare characters. By the Unicode era, one design could finally be shipped as a family covering several regions.

![Five stages from paper to screen](/blog-images/kai-fonts/en-pipeline.png)

*Figure 4: The five stages a computer Kai usually passes through.*

## Closing

Computer Kai is where Chinese calligraphy meets information technology.

From the MOE Standard Kai and the CNS 11643 Kai in Taiwan, to Free HK Kai in Hong Kong, to the multi-region Arphic open Kai, these typefaces show a writing culture continuing into the digital age.

They keep the local handwriting traditions each region developed, and through character encoding, open licensing and software, they let Kai keep travelling across computers, the internet and mobile devices.

In a digital age, a typeface is not only a design resource. It is infrastructure for handing on a written culture.

## References

- [MOE Standard Kai (language.moe.gov.tw)](https://language.moe.gov.tw/)
- [Open Government Data: CNS 11643 fonts](https://data.gov.tw/dataset/5961)
- [Free HK Fonts](https://freehkfonts.opensource.hk/)
- [CJK Unifonts (Freedesktop Wiki)](https://wiki.freedesktop.org/www/Software/fonts/)
- [W3C Chinese Layout Requirements (clreq)](https://www.w3.org/TR/clreq/)
- [Iansui (GitHub)](https://github.com/ButTaiwan/iansui)
