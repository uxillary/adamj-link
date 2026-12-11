# H01 local prototype sources

Isolated design exploration, **not an integrated homepage**. The owner accepted P07 and authorised H01 on 11 December 2026. The owner selected B and authorised H02 on 11 December 2026. These accepted comparisons remain archived; see the H02 integration report. See [the review report](../H01-prototypes.md).

From the repository root, with Node 18 or later:

```powershell
node planning/homepage/prototype-h01/build.cjs
node planning/homepage/prototype-h01/build.cjs --check
node planning/homepage/prototype-h01/serve.cjs
```

Open [the comparison](http://127.0.0.1:43812/), [A](http://127.0.0.1:43812/a/), [B](http://127.0.0.1:43812/b/) or [the existing homepage](http://127.0.0.1:43812/baseline/). Stop an existing process on port 43812 before starting another copy. The current review session runs the identical sources from ignored `.local/homepage/h01/`. Generated `a.html`/`b.html` are intentionally ignored; build them again after changing the catalogue. `homepage-baseline.html` preserves the original extraction inputs after H02 updates the real homepage.

The gallery offers real 1440/820/390px iframe viewports and both themes. Open full size to judge type and interactions. The accepted Projects and secondary-page destinations use the existing preview at port 43807; keep that server running when reviewing those links. This prototype server binds only to loopback and serves an explicit public-file allowlist. It does not expose planning files, private originals or `.local` archives.

`curation.json` contains ordered canonical IDs plus one verified release date/source reference. `build.cjs` reads actual project records and the frozen original homepage's form/social/legal markup. It never writes `index.html`, the library, the catalogue or shared styles/scripts. `common.css` contains experimental homepage layout and proposed shell presentation. `prototype.js` adapts the existing shared `LivingArtworkController`; there is no second animation engine. The bundled Inter subset is the same approved review font, with its OFL licence.

Local API boundaries are deliberate: views are read through a GET without adding public visits; writing uses the existing feed handler; contact returns an honest 503 without sending anything. Full form success/retry was qualified using local intercepted responses. No video player or sprite is requested until the visitor opts in. This server is a review aid, not deployment configuration.

The accepted working tree and file hashes are archived in ignored `.local/homepage/h01/accepted-p07.zip` and `baseline.json`; no Git reset is needed to retain the existing homepage. The running H01 review now resolves shared files against the immutable P07 snapshot in `.local/homepage/h02/baseline-site`, so H02 cannot change its visual reference.
