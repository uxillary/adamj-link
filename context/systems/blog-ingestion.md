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

---

## Blog Counter

The total blog post count is calculated separately inside the automated repository.

Multiple project websites expose:

posts-count.txt

These values are summed by GitHub Actions.

The result becomes:

blog-total.txt
