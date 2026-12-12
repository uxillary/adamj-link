# Blog Ingestion

## Purpose

The Writing section displays the latest content from 404cache.

This system is independent from the blog counter.

---

## Source

Frontend

↓

/api/infinite-curios-latest

↓

JSON

↓

Rendered cards

---

## Displayed Information

Each article includes:

- title
- summary
- category
- publication date
- destination URL

The badge uses the first non-empty RSS `<category>` from the blog's post tags.
Editorial tag order is controlled in the blog repo; the hosting comparison puts
`Hosting` first. Older feeds retain recognised section labels such as `Guide` or
`Tool`; category-independent URLs without tags use `Article`, never a post slug.

## Regression protection

`tests/blog-feed.test.mjs` checks tagged canonical URLs, blank tags, XML/CDATA
decoding and safe older-feed fallbacks. The RSS badge contract workflow runs it
on pull requests and pushes to main. `scripts/build-release.mjs` also runs it
before creating the Cloudflare release package, so publication fails if these
behaviours regress.

The blog's post-build RSS check compares the exported `out/feed.xml` with the
published post metadata, including tag order. Keep the most useful topic first
when editing tags in the blog repo; changing a post URL must not change its badge.

---

## Blog Counter

The total blog post count is calculated separately inside the automated repository.

Multiple project websites expose:

posts-count.txt

These values are summed by GitHub Actions.

The result becomes:

blog-total.txt
