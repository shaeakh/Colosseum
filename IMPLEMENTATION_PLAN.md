# Admin-controlled tour implementation

## Scope

Implement requirements 1–9, 12 and 13 across the Express API, React dashboard and Flutter client. Narration uses device TTS. Ticket gating is deferred. Geographic coordinates are authoritative, with manual Floor selection and Normal/Satellite map views.

The current scope excludes the custom Floor Itineraries editor and Park Settings. The implementation notes below describe the earlier scope. The app uses the built-in outdoor settings and existing walking paths.

## Execution order and acceptance gates

### 1. Establish baseline and compatibility

- Run backend tests/build, web build and Flutter analysis/tests.
- Inventory API response shapes, cached bundles and seed coordinate provenance.
- Preserve stable IDs. Treat legacy canvas coordinates as migration input rather than overwriting them with guessed GPS values.
- Add schema versions to downloaded bundles and define backward-compatible readers.

### 2. Synchronization foundation — requirement 12

- Make cache identity include language and content version.
- Distinguish successful empty results from network failures.
- Stage and validate complete bundles before replacing the last valid cache.
- Invalidate manifests and Redis entries after every content mutation.
- Add refresh status, last successful sync and bounded configurable refresh intervals.
- Keep local visit progress separate. Test deletion of the last item, failed refresh, language switching and retries.

### 3. Geographic positioning and Floor display — requirements 3–4

- Retain synchronized manual coordinate fields and draggable markers.
- Persist Floor reassignment and validate coordinate ranges.
- Use geographic positions for rendering and distance calculations.
- Migrate itinerary geometry and navigation distance calculations together.
- Preserve missing-coordinate fallback until legacy data is verified.
- Test Floor switching, map-style switching, position edits and old bundles.

### 4. Configuration and arrival behavior — requirements 5, 7–8

- Extend ParkConfig with map defaults, fallback start, sync settings and navigation defaults.
- Add a permission-protected dashboard editor and mobile configuration cache.
- Implement global → Landmark → Floor overrides, then explicit Viewpoint arrival radius.
- Parse/cache radius and optional heading; use circular angular difference and configurable tolerance.
- Retain dwell, freshness, accuracy and departure checks; prevent repeat automatic narration.
- Never treat fallback start coordinates as a measured visitor location.
- Test heading wraparound, zero-degree heading, unavailable sensors and offline settings.

### 5. Languages and TTS — requirements 1–2

- Implement language CRUD and readiness/publication validation.
- Add translated Landmark, Floor, Viewpoint and instruction editing.
- Localize fixed UI and instruction templates for supported application languages.
- Persist locale and use language-specific caches and matching TTS locale.
- Remove uploaded-audio fields from active forms/contracts while tolerating historical records.
- Preserve playback controls and text access when voices are unavailable.
- Test fallback language, voice failure, narration completion and interrupted speech.

### 6. Floor itineraries — requirement 6

- Add authenticated itinerary CRUD, draft/publication states and reference validation.
- Build geographic entry/exit and waypoint editor with separate stop ordering.
- Calculate path length and distinguish estimated walking time from TTS duration.
- Prevent dangling references when content is moved or unpublished.
- Integrate ordered stops, paths and exit completion with mobile navigation.
- Test empty itineraries, moved stops, skipped stops and active-tour content updates.

### 7. Outdoor routes — requirement 9

- Reuse existing pedestrian-route CRUD with direction and localized instructions.
- Build route list and geographic point editor; expose accessibility metadata.
- Rebuild the mobile routing graph after successful sync.
- Respect publication, direction and disconnected paths.
- Test closed routes, reverse travel and unavailable connections.

### 8. Progress and analytics — requirement 13

- Define versioned event schemas and anonymous installation/session identifiers.
- Add explicit consent and withdrawal controls.
- Implement offline event queue, idempotent ingestion and bounded retention.
- Define pause, abandonment and completion semantics before aggregation.
- Add authorized aggregate dashboard views with date/content/language filters.
- Test consent denial, retries, duplicate events and interrupted sessions.

### 9. Final verification

- Run relevant automated checks and production builds.
- Verify dashboard → API → sync → mobile behavior for each feature.
- Use a physical device for GPS, compass and device-voice verification.
- Report migration requirements and any unverified behavior before deployment.

## Current progress

- Repository inventory completed. Working tree was clean at implementation start.
- Synchronization now accepts explicit empty collections and separates Viewpoint caches by language.
- Manifest checks read the requested language bundle, allowing a new language to download even when the global content hash is unchanged.
- The active Floor applies successful empty Viewpoint lists. Removed stops clear their selection and narration, no longer appear in displayed route segments, and cannot be replayed by a pending arrival instruction. Mobile fetches every page before replacing the cached Floor's Viewpoint list.
- Bundle and manifest now commit in one cache write. Older catalog overrides are invalidated by generation. Visitors can download the latest tour and see the last download time. Admins can request revalidation and set the automatic sync interval for both map screens.
- Added a Park Settings dashboard route and sidebar entry for the existing park center, boundary and landmark threshold API. Backend coordinate and positive-radius validation now matches the form.
- Flutter HomeController now loads cached park settings and refreshes the existing API on startup, resume and periodic refresh. It uses configured centers/boundaries and per-landmark proximity thresholds, including legacy key aliases.
- Park Settings configures the Outdoor Map's initial center and zoom, the fallback route start, and the park boundary. A fallback start does not create a visitor marker or trigger an arrival prompt. Navigation settings support global, Landmark and Floor rules. Viewpoint-specific radius takes precedence.
- Pedestrian Routes has an admin catalog and map editor for draft and published routes, including ordered waypoints, direction, translated forward instructions, distance, estimated walking time and wheelchair accessibility. Flutter rebuilds the published graph and enforces one-way links.
- Language catalog and translated Landmark, Floor and Viewpoint content editors are live. Flutter ships the main tour interface and voice prompts in English, Italian, Spanish, French, German, Portuguese, Japanese and Korean. The Dashboard controls which bundled languages visitors can select. Backend bundles include translated content and instructions where provided. A Viewpoint with no narration in the selected language offers readable fallback text.
- Floor Itineraries supports draft and published plans with geographic entry/exit, drag-to-reorder stops, walking waypoints, distance overrides, estimated time and translated leg instructions. Flutter renders published plans, shows details for the active leg and navigates to the geographic exit. Switching Floors applies the configured initial camera. Existing legacy routes remain readable.
- Visitor analytics defaults to off. Opt-in events queue offline, retries deduplicate by event ID, and the admin dashboard displays aggregate counts and completed-tour duration. Withdrawal clears unsent events. Sent events expire after 90 days.
- Removed development authentication bypasses and fake dashboard sign-in. The live API smoke test verified that protected requests without a token are rejected.
- Viewpoint radius and optional heading now survive Flutter JSON/cache/copy operations. Navigation uses the per-stop radius and a 20-degree heading tolerance, including north wraparound. Backend preserves zero-degree headings. Verified 36 existing navigation/repository tests and 2 new trigger tests.
- Viewpoint pins and arrival/departure distances now use saved geographic coordinates where available. Legacy canvas coordinates still support records without valid GPS positions and existing floor entry/exit paths. Backend validation checks geographic bounds, positive radii and valid headings.
- Live compass updates now reevaluate heading-gated arrivals while stationary, using a fresh, previously accepted position. Verified 86 Flutter tests and 26 backend tests.
- Viewpoint Floor reassignment now persists through the API, checks moderator access on both Floors, and rejects moves that would leave dangling itinerary references. The dashboard displays real save failures and no longer sends audio fields or fixed canvas coordinates when editing a Viewpoint.
- Configurable heading tolerance and unavailable-compass/voice feedback are implemented. Legacy canvas-only records still require verified coordinates before they can fully use geographic navigation.
- Verified backend and dashboard builds, 29 backend tests, 230 Flutter tests, and API smoke checks against an isolated MongoDB instance covering configuration, revalidation, translations, itinerary publication, one-way routes, and analytics. No Android device was connected for physical GPS, compass or voice verification.
- Park Settings now accepts an ordered list of published outdoor stops, legacy arena dimensions, the maximum cache age and a package version for revalidation. Expired downloads refresh when online and remain usable offline if the refresh fails.
- Set the Flutter API origin at build time with `--dart-define=COLOSSEUM_API_URL=https://your-api-host`. The latest published download is the Dashboard-managed offline content. The seed bundled in the app supplies content for devices that have never been online and is updated with an app release.
- Viewpoint editor and tour payloads now use narration text without audio URL or duration. The legacy public preview can still read historical audio links. Its API no longer accepts audio mutations.
- Final checks passed for 233 Flutter tests, 29 backend tests, and the backend and dashboard production builds. An isolated MongoDB smoke test confirmed the new Park settings, offline package version and narration language fallback. Physical device verification is still pending.

### Release handoff

- To update the bundled offline seed, take the `data` object from `GET /api/v1/tours/bundle?lang=en`, add `"seedFormat": "published-bundle-v1"`, and save it as `ColosseumClient/assets/data/colosseum_seed.json` before the next mobile build. Map tiles, remote images and device voices are separate.
- The visitor privacy notice is available at `/privacy`. During development, the page marks missing operator or email details as pending and shows a draft banner. Set `VITE_PRIVACY_OPERATOR` and `VITE_PRIVACY_CONTACT_EMAIL` using the operator’s confirmed details before publishing. Confirm the final policy with the operator, including hosting, processors and how visitors can exercise their rights.
- Leave `COLOSSEUM_PRIVACY_URL` unset while the public URL is pending. Once the notice is published, build the mobile app with `--dart-define=COLOSSEUM_PRIVACY_URL=https://your-public-site/privacy` to show the link in the analytics consent dialog. Its short analytics disclosure is also available offline.
- The stop report uses the last recorded Viewpoint from sessions with a stop event and no completion event in the selected reporting period. It cannot identify where an unreported app exit took place.
- The checked-in visitor translation catalog covers 5 Landmarks, 12 Floors and 51 Viewpoints in Italian, Spanish, French, German, Portuguese, Japanese and Korean. The current English Viewpoint seed uses its titles as the narration text, so these translations supply the equivalent short text. Review wording and pronunciation before releasing them to visitors.
- For an existing database, run `npm run db:seed-translations` from the backend directory to preview the import. To apply it to the verified database, run `npm run db:seed-translations -- --apply`. The import preserves existing translations, skips missing languages and skips content with different English source text. Use the Dashboard to translate those entries. The regular database seed clears data and is for fresh installations.
