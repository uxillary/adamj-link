# Living artwork — shared contract and lifecycle

P05 owner accepted and integrated locally · 10 December 2026. Two authoritative `media.motion` records in `data/projects.json` reference the selected public derivatives; the other eighteen remain `null`. [Private comparison configurations](../planning/project-library/20-p05-motion-candidates.json) retain preview-only paths and are not production input. The Projects page imports the player; the homepage remains unchanged. [Acceptance and core correction](../planning/project-library/21-p05-accepted-integration.md).

## Use the existing project record

The consumer owns project selection and accessible controls. The player owns decorative playback. A future homepage can pass the same project ID, cover, accent and accepted `media.motion` object as the library, without another animation engine or artwork copy.

```js
import {LivingArtworkController} from '/scripts/living-artwork.js';

// Once per document, after the relevant motion configuration is accepted.
const artwork = new LivingArtworkController();
// `surface` contains the complete original poster <img> from project.media.cover.
// Load styles/living-artwork.css; keep controls outside any capsule <button>/<a>.
surface.style.setProperty('--project-accent', project.accent);
if (project.media.motion?.enabled) {
  const item = artwork.register(surface, {
    projectId: project.id,
    motion: project.media.motion,
    treatment: project.media.motion.defaultTreatment,
    clip: project.media.motion.defaultClip,
  });
  play.addEventListener('click', () => artwork.play(item));
  pause.addEventListener('click', () => artwork.pause(item));
  showStatic.addEventListener('click', () => artwork.stop(item));
  surface.addEventListener('artworkstatechange', ({detail}) => {
    status.textContent = detail.state; // Translate states to useful visible labels.
  });
}
// When a page/component is permanently removed:
// artwork.destroy();
```

Import/register alone downloads no optional assets. Register only approved motion records; keep the original poster as a useful no-JavaScript/unsupported-media fallback. This is an opt-in component, not an automatic enhancement of every project card. A caller should stop a selected surface when its project is no longer relevant, even if it remains on screen.

## Version 1 media.motion

| Field | Meaning |
| --- | --- |
| `version` | `1`; horizontal sprite strips and portrait capsule layers |
| `approval` | `owner-accepted` in authoritative runtime records; the generator rejects unaccepted configurations. Private comparison records remain `prototype-only` |
| `enabled` | Per-project boolean. `false` keeps the entire media configuration but renders only the complete static poster, with no optional downloads |
| `defaultTreatment` | Catalogue default, currently `living` for both accepted records; saved visitor choices remain respected |
| `canvas` | Logical 600×900 composition coordinates, independent of responsive CSS size |
| `layers[]` | Back-to-front order; each image has `id`, local `src`, intrinsic width/height, bytes/SHA-256 and optional `effect` (`light`, `depth`, `particles`). Exactly one `{id: "character", kind: "sprite"}` marker specifies sprite stacking order |
| `character` | Logical x/y, display width/height, original integer pixel scale and source pivot; padded native cells retain their registration across frames |
| `clips` | Named strip source, intrinsic dimensions, native `cellWidth`/`cellHeight`, physical `frames`, `frameMs`, and explicit logical `sequence` |
| `defaultClip` | `idle` for both candidates |
| `treatments` | `gentle`, `living`, `expressive`: numeric light opacity bounds/cycle duration, depth displacement and existing-particle displacement/cycle duration |

Image geometry and frame indices are validated before use. Every image must decode at the declared dimensions. Assets are same-origin and explicitly referenced; nothing is discovered from source repositories or filenames at runtime. Candidate recipes/provenance keep absolute private source paths outside tracked files.

All three treatments use identical authentic sprite timing. Elma idle is eight frames at 300ms (2.4s), working eight at 200ms (1.6s). Squish's five physical idle frames use the original sixteen-entry sequence at 500ms (8s). Repeated entries deliberately hold a pose; they are not extra interpolated frames. No character bobbing, tweened poses, frame recolouring or artificial blink is added.

The original character shadow is separated from the accepted character layer and retained at its exact registration. The native sprite replaces the entire original silhouette. Non-character layers stay independently composited in their original order; source typography stays fixed. WebP motion derivatives are lossless and verified after compositing on both black and white. Source/master registration proofs remain private.

## Playback behaviour

`play(item)` transfers explicit ownership to one surface. Native mouse hover calls the same controller with temporary ownership; pointer leave returns to the poster. Hover never steals an explicit selection. Touch and keyboard use normal project selection and the labelled floating Play/Pause control. The Projects adapter requires explicit Play before any hover/selection can start motion. Keyboard focus alone does not begin endless motion. Optional `canPlay` and `beforePlay` callbacks allow a consumer to respect its saved choices and choose an approved random variant once on fresh activation, without adding selection/storage logic to the player.

`pause(item)` retains the current sprite/environment frame and elapsed phase. `play(item)` resumes it. `stop(item)` restores the complete original poster and retains elapsed phase for later intentional playback; `{reset: true}` deliberately restarts next time. `setClip(item, name)` deliberately resets the new clip's phase and loads it only if needed. `setTreatment(item, name)` changes environmental settings without restarting the character.

IntersectionObserver suspends surfaces below 5% intersection; `visibilitychange` handles tab hiding. Both remove the sprite timer, pause environmental animations and show the poster. An explicitly selected surface resumes its retained sprite and environmental phases when visible again. Environmental timeline positions are saved/restored because hiding a stage with `display:none` otherwise cancels CSS timelines. A reduced-motion change drops ownership, returns all surfaces to posters and invalidates pending stage commits. Restoring the preference never autoplays. A paused user preference survives offscreen/hidden suspension.

One timeout schedules the next source frame boundary at 2–5 callbacks/second, rather than running a permanent requestAnimationFrame loop. Only the small native character canvas is redrawn, with smoothing disabled and CSS `image-rendering: pixelated`. Independent opacity/bounded-transform effects use CSS animation and pause with the same lifecycle. No `will-change` blanket, canvas scene redraw, audio, video player or rendering dependency is introduced.

Loads are transactional: the current complete poster stays visible until every required layer and the requested sprite decode. A failed/mis-sized asset leaves the complete poster, clears playback ownership and schedules no retry loop. A later explicit activation can retry. Pending requests may finish in the browser cache after deactivation, but token checks prevent a stale scene from appearing. Decoded sources are reused across treatments; inactive surfaces schedule no sprite work. `unregister(item)` disposes a recreated detail surface; `destroy()` disconnects the whole document's observers/listeners, invalidates pending work and removes stages.

`artworkstatechange` reports static/loading/playing/paused/offscreen/hidden/reduced/failed transitions, not per-frame announcements. `artworkerror` supplies a diagnostic message. `getState(item)` exposes phase/frame/timer counters for local verification. Keep stage content `aria-hidden`; the original poster's alt text and adjacent HTML remain authoritative.

## Acceptance boundary and limits

Both idle candidates recommend **B — Living**. Elma's laptop-working clip is an authentic optional comparison, with a wider source footprint; retain idle as the default capsule presentation. Squish tending is intentionally excluded because the approved enlarged character no longer aligns with the source scene's contact point. P05 does not invent a replacement pose or move the accepted composition to force that action.

Owner refinement, 11 December 2026: every Projects page visit starts static with a visible Play icon above the back-to-top arrow. One floating Play/Pause control serves both shelves and dedicated views; the production motion-settings toolbar is removed. Living/Idle remains the catalogue default when playback is enabled. Approved treatments/clips, saved treatment/clip preferences, independent enable switches and the private P05 comparison are retained. A legacy Static preference switches to the catalogue treatment when Play is explicitly requested. Random still chooses once on fresh activation and retains source timing and its choice through pause, visibility suspension and resize. Playback consent is per page visit; a previously saved playing state never causes autoplay.

For reversible configuration, edit only `media.motion.enabled` for the selected project and regenerate the static page. Disabling either record leaves the other playable. With both disabled, the artwork controls disappear even when a visitor has a saved pause preference. Re-enabling restores the same approved configuration and assets; the P05.1 isolated build test reproduces the current page exactly. Visitor preferences are never rewritten merely because a catalogue record is disabled.

H02 adds the actual homepage as a second consumer: `scripts/homepage.js` registers its hero/building surfaces with one instance of this same controller. It reads the catalogue-derived motion subset embedded by `build-homepage.mjs`; it does not maintain a second set of frame/timing/media settings. Each new document still starts static. Disabled characters render complete linked static covers at build time; the other character remains independently playable, and both disabled hides Play. Regenerate Home and Projects when changing shared motion data (Home build, shell sync, Projects build). The [H02 integration report](../planning/homepage/H02-integration.md) records isolated reversal, lifecycle, failure and runtime checks. The controller and all approved sprite/layer assets are unchanged.

Version 1 is not a general video/skeletal animation system. One-shot/contact-action sequencing and additional projects remain future work if needed. All original accepted files are preserved; Ember's displayed poster and layers use the owner's bounded core-registration correction. GPU memory/energy, physical device behaviour and assistive-technology review need later device testing; local measurements are documented in the [prototype report](../planning/project-library/19-p05-living-artwork.md) and [integration record](../planning/project-library/21-p05-accepted-integration.md).
