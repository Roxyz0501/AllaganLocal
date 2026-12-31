# Publication state

## 2026-10-08 Allagan Local 0.1.0.1

- Release: https://github.com/Roxyz0501/AllaganLocal/releases/tag/v0.1.0.1
- ZIP: https://github.com/Roxyz0501/AllaganLocal/releases/download/v0.1.0.1/AllaganLocalPlugin-0.1.0.1.zip
- SHA-256: `5ACEE10D54FFB8B202BA09A5C6504AF2BA03ED438A660E82708A0616ED220FE0`.
- Startup remains enabled by default. Restart replaces only the owned server and also starts a stopped server. External processes remain untouched.
- Optional local browser-settings migration seed restores missing preferences; no private seed/data is distributed.
- Clean build, nine lifecycle checks, packaged startup and migration-preservation/cross-origin checks passed. Public ZIP hash/manifest verified. Native restart button has not been exercised in game.

2026-10-08: User requested public release of this standalone plugin.

Version 0.1.0.0 is prepared as an initial public preview. Clean Release build: zero warnings/errors. Six host lifecycle checks and packaged server/seven-language asset checks passed. Original website regression suite: 39 passed. No user data, histories, cached game assets or credentials are packaged.

In-game acceptance remains unverified and some detailed text is not translated; disclosed in README and release notes.

- Source: https://github.com/Roxyz0501/AllaganLocal
- Release: https://github.com/Roxyz0501/AllaganLocal/releases/tag/v0.1.0.0
- ZIP: https://github.com/Roxyz0501/AllaganLocal/releases/download/v0.1.0.0/AllaganLocalPlugin-0.1.0.0.zip
- Icon: https://raw.githubusercontent.com/Roxyz0501/AllaganLocal/main/images/icon.png
- Anonymous repository/icon HTTP 200 verified; icon content type image/png. Public ZIP matches SHA-256 `CAC3985CD433F1A8DADCAC90DFCB8AD6046BF95862481438C58BB256C4D6EBCF`.
- Packaged author, RepoUrl and IconUrl verified; no personal inventory/history/cache data. Shared-index registration published in `18bcc1658395cfd19a544dff033bf1f338f7203c`; anonymous commit-pinned index verified with all six entries. Normal main URL temporarily retained a cached five-entry response (max-age 300).
## 2026-10-08 Allagan Local 0.2.0.0 — published

- Seven-language interface completion, persisted initial language resolution, live Config-to-website synchronization, and bundled OFL font subsets.
- Clean Release: zero warnings/errors; 410 localization checks, 42 web tests and nine host lifecycle checks passed. Packaged startup/resources/migration checks passed.
- Native in-game UI acceptance remains unverified; documented in LOCALIZATION_IMPLEMENTATION.md and release notes.


- Release: https://github.com/Roxyz0501/AllaganLocal/releases/tag/v0.2.0.0
- ZIP: https://github.com/Roxyz0501/AllaganLocal/releases/download/v0.2.0.0/AllaganLocalPlugin-0.2.0.0.zip
- Source commit: `450260521c130dc75730732a27057c39a49ab173`. SHA-256: `80EACB814A60EFFC8FDC33D3125E28EC9DFC10B2A2DCC32FB0E6553F5D810C1F`.
- Anonymous repo/icon HTTP 200 (image/png); public ZIP hash and packaged metadata verified. Shared registration `1e165529bccec42614860284ef74397f6ce9655f` verified at both commit-pinned and normal main URLs (six entries, five other entries unchanged).

## 2026-10-09 Allagan Local 0.2.0.1 — local crash-fix preparation, not published

- Routes font additions through the real SDK OnPreBuild helper; the toolkit can implement both phase interfaces, so interface type tests are not phase checks.
- 44 real-SDK delegate lifecycle checks passed; the old implementation fails the same regression test. 410 localization checks and clean Release rebuild (zero warnings/errors) passed; isolated package validation passed.
- No installed DLL replacement, GitHub release, or shared index change. The public release remains 0.2.0.0. Native in-game startup/rendering are unverified.
- Prepared ZIP SHA-256: `3537016F371A047E54DE79E3A42F90F5DA69C68F5BA2A2C21F607E0B9BAC81A3`. Packaged DLL matches the fixed Release DLL; all four regional fonts retained.


## 2026-10-09 Allagan Local 0.2.0.1 — published

- User explicitly authorized publication. Release: https://github.com/Roxyz0501/AllaganLocal/releases/tag/v0.2.0.1
- ZIP: https://github.com/Roxyz0501/AllaganLocal/releases/download/v0.2.0.1/AllaganLocalPlugin-0.2.0.1.zip
- Source 33a5983; shared registration ee5098524dc99e270bb44b0ee17e0356f8c5d755.
- SHA-256: `3537016F371A047E54DE79E3A42F90F5DA69C68F5BA2A2C21F607E0B9BAC81A3`. Anonymous ZIP hash and repository/icon HTTP 200 verified. Shared commit-pinned URL verified: six entries, five other entries unchanged. Normal main URL still returned cached 0.2.0.0 at verification; installer visibility may be delayed by CDN caching.
- 44 font lifecycle checks, 410 localization checks, Release build zero warnings/errors and package checks passed. Native in-game startup remains unverified. Installed DLL was not replaced.


## 2026-10-11 Allagan Local 0.2.0.2

- Release: https://github.com/Roxyz0501/AllaganLocal/releases/tag/v0.2.0.2
- ZIP: https://github.com/Roxyz0501/AllaganLocal/releases/download/v0.2.0.2/AllaganLocalPlugin-0.2.0.2.zip
- Source 3b54367; SHA-256 `771AF4E1C8CE6CF7DEEC50088190863D01B0C54777BD5D052B8270BA47C57C5C`.
- Keeps server alive across plugin/game exit, reuses existing instance, writes logs independently of parent pipes. Fixes exclusive sidebar selection and stale history responses.
- 13 host checks including actual parent process exit/reuse, 43 Web checks, clean Release zero warnings/errors and packaged runner validation passed. Native in-game acceptance unverified.
- Public repository/icon HTTP 200 (image/png) and downloaded ZIP hash verified. Five other entries unchanged.

- Shared registration `89bda8d2eb1a77433f3100e5f5c0abda1601224a` verified at both commit-pinned and normal main URLs: HTTP 200, six entries, Allagan Local 0.2.0.2.


## 2026-10-11 Allagan Local 1.0.0.0

- Release: https://github.com/Roxyz0501/AllaganLocal/releases/tag/v1.0.0.0
- ZIP: https://github.com/Roxyz0501/AllaganLocal/releases/download/v1.0.0.0/AllaganLocalPlugin-1.0.0.0.zip
- Source `976f6d492286cdf882bc236c4a68a442479d0f1b`; SHA-256 `0C3D7A7975181825B085230AD22BF5119571F09296297BB3198A95E8EB6E5B34`.
- Canonical StandardPluginTabs.cs copied byte-for-byte; separate LanguageSettings and Support tabs. Saved language, migration, browser sync and persistent server preserved. No new data/API requests.
- 485 localization, 44 font, 43 Web and 13 host checks passed. 1,361 codepoints covered by four fonts. Release zero warnings/errors; package startup/manifest verified. Native in-game acceptance unverified.
- Public repository/icon HTTP 200 (image/png), downloaded ZIP hash verified. Only Allagan Local index entry changed; all other entries preserved.

- Shared registration `cd0374b415897d0137aa26f735208506e543a1f6` verified at the anonymous commit-pinned URL (HTTP 200, seven entries, all other six preserved). Normal main URL returned cached 0.2.0.2 at verification.

## 2026-10-12 local follow-up — not published

- Updated canonical StandardPluginTabs and routed Settings, Language settings, Support through one final DrawStandardTrailingTabs call. Existing visible order is unchanged.
- Canonical equality/order integration test passed, 485 localization checks passed, Release rebuild zero warnings/errors. No data access or Web changes. In-game rendering unverified.
- Public version and ZIP remain 1.0.0.0 without replacement. This change is pending a future release.


## 2026-10-12 Allagan Local 1.0.0.1

- Release: https://github.com/Roxyz0501/AllaganLocal/releases/tag/v1.0.0.1
- ZIP: https://github.com/Roxyz0501/AllaganLocal/releases/download/v1.0.0.1/AllaganLocalPlugin-1.0.0.1.zip
- Source 85d9aee; shared registration `1b04fe414fd37cebfe0956ce4e95860917295fa6`.
- SHA-256: `23FB31B1EFBC1245A78F4B1FAF00FF2147E2BE25CB7ED46D086DAA3B1242C387`.
- Canonical trailing tab helper and order integration test passed; 485 localization checks and Release build zero warnings/errors. Package startup/manifest/resources verified. Native in-game rendering remains unverified. Existing 1.0.0.0 asset unchanged.
- Public repo/icon HTTP 200 (image/png), downloaded ZIP hash verified. Connector and pinned public index show 1.0.0.1; normal main raw URL retained cached 1.0.0.0. All other index entries preserved.

## 2026-10-18 local history repair — not published

- Confirmed live money-history.json was truncated/zero-filled from byte 106,954,752 (28,962,265 zero bytes). The API reported history load failure and stopped capture. Exact cause of the on-disk corruption is unknown.
- Preserved original in server-data and ignored artifacts/history-repair-20261018. Explicit offline salvage recovered 24,827 complete series through October 15; merged the valid October 8 migration snapshot for missing series (31,806 total). Missing dates are not fabricated.
- Added flushed atomic history snapshots and one previous-generation backup (hard link on NTFS, flushed copy fallback). Startup can recover a valid backup while preserving damaged main. No unbounded backup rotation; corruption files are only created on actual recovery.
- Fixed aggregate timeline/daily mismatch when an entity has missing dates, included unchanged daily observations, and added previous-day starting balance to the intraday chart. Reused the JST date formatter.
- Removed internal item-owner and asset-summary series from history entity choices/API transfer.
- 48 Web tests passed; API integration rerun passed after response filtering. Actual plugin runtime patched locally and restarted (no old standalone server or autostart enabled). Public 1.0.0.1 asset is unchanged.
- Live APIs confirmed October 18 capture and restored previous-day comparisons on October 15 for retainers, lists and items. October 16–17 were not recorded, so October 18 comparison remains unavailable.
- Measured 8 history reads including repeat/navigation/concurrent requests: HTTP 200, no history-file writes, 190–385ms, 29–789KB per response. Current all-gil response 41.5KB; 18-day pre-filter response was 3.29MB (different date ranges, not a direct ratio). One backup exists. Goal: no writes on unchanged reads; no new DB/external calls. First startup recovery/changed inventory intentionally writes a snapshot; raw item-location detail remains a larger legacy response. Evidence in ignored repair artifact directory.

## 2026-10-18 Allagan Local 1.0.0.2 published

- Release: https://github.com/Roxyz0501/AllaganLocal/releases/tag/v1.0.0.2
- Source: 051e4a4d2385db2ce2b65d969b7ee6e32d9e7d33; shared index: db122e5e1d5c4a2c85f30f56a459135f7902334f.
- ZIP SHA-256: 35D3A5AFD690F2B18754768676F7DC97AB925618A59A14FC48AD3300C90D45CD.
- Release build: zero warnings/errors. 48 Web tests and subsequent API integration verification passed. Packaged server, seven dictionaries, fonts, isolated data, and 1.0.0.2 manifest verified.
- Anonymous repository HTTP 200, public ZIP download hash matches, commit-pinned public distribution index verified. Only AllaganLocalPlugin index entry changed; all other plugins retained. No private history or recovery artifacts included.
- A running older server may need a website restart after plugin update. Automatic recovery requires a valid backup; already-lost history is not reconstructed by installing this release.

## 2026-10-19 Allagan Local 1.1.0.0 — release preparation

- Purchase history interoperates read-only with Gil Ledger; global/character summaries, filters, charts and character-detail entry. Shared CSV export supports column order/selection and multiple browser-local presets.
- Settings lists Gil Ledger installation/running status. Seven dictionaries include new purchase/export terms; 1,397 codepoints covered by all four font subsets.
- Release rebuild zero warnings/errors; 54 Web/shared-tab checks, 485 localization checks, 44 font checks passed. Native game settings rendering remains unverified.
- Public package excludes personal inventories, histories, databases, caches and local verification artifacts. Purchase history still requires recorded source data; a running older site must be restarted after updating.

## 2026-10-19 Allagan Local 1.1.0.0 — published and verified
- Release: https://github.com/Roxyz0501/AllaganLocal/releases/tag/v1.1.0.0
- Source: 4060ea45948f2480f16de55131a4da0d9d52a9ca
- Shared index: Roxyz0501/DalamudPluginRepo commit eac5ab40f7300ff56615b6767f0fbedc3e1ee408; other 10 entries unchanged.
- Public ZIP SHA256: B623EE0CC47D6598E2089CFF48638A19781C987E3FBA3B657F29940F5E16DF54 (matches validated package).
- Anonymous public ZIP download, live index version/URL, repository and icon HTTP 200 verified.
- Packaged server, seven dictionaries (714 terms), fresh isolated data, manifest URLs and absence of bundled user data: PASS.
- Purchase history and configurable CSV presets published. Use plugin update, then restart site from settings if the old server remains running.

## 2026-10-19 Allagan Local 1.1.0.1 — published
- Release: https://github.com/Roxyz0501/AllaganLocal/releases/tag/v1.1.0.1
- Parent inventory name search, scoped results opened and highlighted; 100 results/page and 30-second unchanged result reuse.
- Source commit 8d6645d; shared index d057d3061d5857f72cb1178376adef231f99ccf7. Other entries preserved.
- Public ZIP SHA256 8C938BF6E07C6C8D5F310B98FB59A0084037B88481090E8C8731DCE646DA3363 matches local package. Anonymous commit-pinned index, repository and icon verified; raw main CDN initially returned cached 1.1.0.0.
- 55 full-suite tests plus new UI adapter test passed. Release build zero warnings/errors; packaged server and 719-term dictionaries passed. No user data bundled, no installed files overwritten.

## 2026-10-19 Allagan Local 1.1.0.2 — loading fix published
- Cause: storage.js imported storage-search.js but server static allowlist omitted that module, returning 404 and preventing app initialization.
- Fixed the route. Package verification now requests every browser JS module and asserts status 200 and JavaScript MIME.
- Clean Release build and full packaged asset verification passed. No installed files overwritten or running server interrupted.
- Release: https://github.com/Roxyz0501/AllaganLocal/releases/tag/v1.1.0.2
- Source 2b437e4; index 99f21c9a4468bcd34d5f179e42fb30f376cc2c6a.
- Public ZIP SHA256 AEE9A01E5A4D377C48C560A379E083343BC061ACFF36693130CC22204B64E9AD matches tested package; anonymous ZIP/index/repository verified.

## 2026-10-19 Allagan Local 1.2.0.0 — published and verified
- Release: https://github.com/Roxyz0501/AllaganLocal/releases/tag/v1.2.0.0
- Source 8a85d69; shared index c0f6f79d0d5a78950148327d511b45b95ea6a186; other plugin entries unchanged.
- Public ZIP SHA256 A5EB368E43AD608A348F54C9384BF7265DC8F0830F89F03578738638BB60C851 matches tested package. Anonymous ZIP, commit-pinned index, repo and icon verified.
- Job levels and capped battle-job badge, storage stack/quantity counts, retainer/character labels, verified existing-server adoption and explicit Stop action.
- 58 Web tests, 14 host checks, 500 language checks, 44 font checks passed; Release clean and all packaged browser modules verified. Game UI rendering not visually tested. Installed server left unchanged.

## 2026-10-23 Allagan Local 1.3.0.0 — published and verified

- Release: https://github.com/Roxyz0501/AllaganLocal/releases/tag/v1.3.0.0
- Source/tag: `7b3c656788ab2a52690ab074f12885e3238dad7e`. ZIP 38,208,996 bytes; SHA-256 `81D1B3118BAACA16FA9D21A0AD30F7E960C94DD2F6AF7A312F76A4964957A98B`; anonymous download and GitHub asset digest match.
- Shared index commit `6f5726abd6c79582ece3e7bb94cb68e98e4c550c`; only AllaganLocalPlugin changed, 12 other entries preserved. Connector and anonymous commit-pinned index return 1.3.0.0; public repo and image/png icon return HTTP 200.
- JST daily SQLite delta history, idempotent migration preserving originals, bounded range cache, changed-only 60-second settings with three backups/recovery, canonical History files tab and browser counts, dirty-item price-cache persistence, graceful host control and cleanup. Gil Ledger SQLite and daily archive compatibility retained. Existing standalone Web app updated in its original folder; automatic startup remains disabled.
- Clean Release: 0 warnings/errors. Passed: 62 Web/API/tab checks, 44 standalone Web checks, 8 native persistence checks, 14 host lifecycle checks, 680 localization checks, 44 font lifecycle checks. Four font subsets cover 1,429 codepoints without missing glyphs. Packaged server/assets/seven dictionaries (735 terms)/manifest/no-user-data checks pass.
- Synthetic old history 10,123 bytes: one further event commits 145 logical record bytes including its ID in one transaction. Unchanged history/settings commits zero. Seven native setting commits: 664 primary/temporary payload bytes and 1,406 backup-copy bytes. These are logical payloads, not physical SSD writes.
- No production migration, installed DLL replacement or running production server changes. Live-game rendering/logout timing, real large-history migration and SSD physical writes remain unverified. A running old 1.2 server must be stopped using the previous plugin before upgrading because it lacks graceful host control. See PERSISTENCE_IMPLEMENTATION.md for limits and measurements.

## 2026-10-23 Allagan Local 1.3.0.1 — sales card layout

- Release: https://github.com/Roxyz0501/AllaganLocal/releases/tag/v1.3.0.1
- Source/tag: `6374adefa48223dc98429b869c5ee397f48941d5`. ZIP 38,209,242 bytes; SHA-256 `933E2D82CF8DC99672A9F66F58BF29F3C6BF96EE71539A0624D68D7F22CAE55C`; anonymous redownload matches.
- Shared index `87ba980f7e7dc62468a1fbc8ff3e3e19f4059167`; only AllaganLocalPlugin changed and 12 other entries preserved. Connector and anonymous commit-pinned index return 1.3.0.1. Public repo and image/png icon return HTTP 200.
- Sales summaries separate identity from amount/count in fixed grid rows. Long identities ellipsize with full hover titles; narrow containers intentionally stack values. Retainer/purchase summary buttons follow the same layout.
- Headless Edge: 15 combinations of three themes and widths 1920/1280/768/390/320 px; equal summary heights, no clipped financial/count values and no horizontal overflow. Four sales/purchase regressions pass. Clean Release (0 warnings/errors); packaged server, browser assets, seven dictionaries and manifest checks pass.
- Synthetic layout fixtures only. Production data, installed DLL and running site were not modified. Update the plugin, restart its website, then reload the browser to apply the new assets. Live-game UI remains unverified.

## 2026-10-25 Allagan Local 1.3.0.2 — whole-application recheck

- Release: https://github.com/Roxyz0501/AllaganLocal/releases/tag/v1.3.0.2
- Source/tag: `b0cddd2dac36e3720a4df3426eb55e19d721103c`. ZIP 38,213,450 bytes; SHA-256 `CD8B4B3DE023353D0C6ACDDBC5AC08CDAAA6B95A8E5ABEFD44ABF5832D643F50`; anonymous redownload and GitHub asset digest match.
- Shared index commit `50883e2a241137bcc11fcae942cf1c3a0dbd7147`; AllaganLocalPlugin only, 13 other entries preserved. Connector and anonymous commit-pinned index return 1.3.0.2; public repository and image/png icon return HTTP 200.
- Corrected marker-loss recovery after subsequent history appends, corrupt-backup save blocking, post-commit backup-promotion retry, purchase worker replacement/shutdown/early CSV exit, and disposable price-cache corruption preventing startup. Eight added regression cases; no history or purchase DB is rebuilt as a cache.
- Passed: 70 Web/API/common-tab tests; 49 standalone Web tests; 14 native settings checks; 14 host lifecycle checks; 680 localization checks; 44 font lifecycle checks. Headless populated server: 18 menu/history/detail/CSV/list flows; layout: 15 theme/viewport cases. Clean Release (0 warnings/errors) and packaged runtime/assets/seven dictionaries/manifest checks pass.
- Shared template remains byte-identical. Synthetic data and isolated ports only; no production migration, installed DLL replacement or running production-site change. Real in-game UI/logout timing, live external-service behavior, large production migration and SSD physical writes remain unverified. See RECHECK_2026-10-25.md.


## 2026-10-26 Allagan Local 1.3.0.3 — follow-up recheck

- Release: https://github.com/Roxyz0501/AllaganLocal/releases/tag/v1.3.0.3
- Source/tag: `e2ab21cf26b3712307fd059c79325bc6b59c6d94`. ZIP 38,215,624 bytes; SHA-256 `A5279BAEFC07E35E81EAFF87589605BF0D886470AF0D8C313449A1700AA244C5`; anonymous redownload matches.
- Shared index commit `d8038652a947c47fd7c2ab418b4a7a817b25bfd7`; AllaganLocalPlugin only, 13 other entries preserved. Connector, anonymous commit-pinned index and normal raw main index return 1.3.0.3. Public repo and image/png icon return HTTP 200.
- Corrected parent-search cached-query races/clear, stale currency errors and unchanged recovery warnings, currency/sales CSV query snapshots, and pending searches after navigation. Five additional regressions include numeric/tag sorting. No schema or translation-key changes.
- Passed: 75 Web/API/common-tab tests; 14 native settings checks; 14 host lifecycle checks; 680 language checks; 44 font checks; 18 headless browser flows; 15 theme/viewport layouts. Release zero warnings/errors; package runtime/assets/seven dictionaries/no-user-data checks pass. Shared History files template remains byte-identical.
- Synthetic data only. Production history, installed DLL and running site were not modified. Live-game UI/logout timing, live external services and production-scale behavior remain unverified. Update the plugin, restart the site from settings and reload the browser. See RECHECK_2026-10-26.md.


## 2026-11-04 Allagan Local 1.3.0.4 — whole-application recheck

- Release: https://github.com/Roxyz0501/AllaganLocal/releases/tag/v1.3.0.4
- Source/tag: `013760b51ad15f575a7d678482219f7323625b1d`. ZIP 38,217,841 bytes; SHA-256 `A7304707DC4213C56720D8B41B44CC1754A5F2710946E72A19E1670EC2C3252F`; anonymous redownload matches.
- Shared index commit `64e45413f7acd4a2fe7746a0f38149909ded7f25`; AllaganLocalPlugin only, 15 other entries preserved. Connector, anonymous pinned index and normal raw main index return 1.3.0.4. Public repository, release and image/png icon return HTTP 200.
- Fixed mylist market-price day changes, export snapshot revisions across exclusions and data changes, invalid history dates/ranges, storage recovery warnings and late item-detail responses/errors after navigation. No schema or translation-key changes.
- Passed: 82 Web/API/common-tab/localization tests; 14 native persistence checks; 14 host lifecycle checks; 680 language checks; 44 font checks; 19 headless browser flows; 15 theme/viewport layouts. Release zero warnings/errors; package/runtime/seven dictionaries/no-user-data checks pass. Canonical HistoryFiles template is byte-identical.
- Persistence counters: seven commits, 664 primary payload bytes, 664 temporary bytes, 1,406 backup-copy bytes; unchanged saves add zero commits. These are logical payload counters, not physical SSD writes.
- Synthetic data only. Production history, installed DLL and running production site were not modified. Live-game UI/logout timing, live external services and prolonged production-scale behavior remain unverified. Update the plugin, restart its website from settings, then reload the browser. See RECHECK_2026-11-04.md.

## 2026-11-08 Allagan Local 1.3.0.5

- Release: https://github.com/Roxyz0501/AllaganLocal/releases/tag/v1.3.0.5
- Source 37bccb74c2f9e775eeebd7d8be5ce00157f1a249, index 17c9e8736f07c9b88fcb2fa55160686c3f38acc3. Public ZIP matches the local file. Pinned index and GitHub main report 1.3.0.5. The raw main CDN still served 1.3.0.4 during verification.
- History navigation preserves the selected target and metric across submenu clicks, Back and reload. Synthetic Edge navigation and package checks passed. Release build had zero warnings/errors. Game UI untested.

## 2026-11-17 Allagan Local 1.3.0.6

- Release: https://github.com/Roxyz0501/AllaganLocal/releases/tag/v1.3.0.6
- Source bb6cdef85b0097af0fdc48bf0b69a889e5f2ac29, index d95b0ed8cde1d057bfb17ef53b7673783afce557. Public ZIP and local package match (38,221,664 bytes, SHA256 482e1e08e60e9118cf3f31f6ec7b7394bcda7d9d466f1a37d23841995b76442f). Repository, release and icon HTTP 200. Pinned index verified.
- Optional archive reader and focused synthetic browser checks passed for matched and missing records. Release build and packaged runtime checks passed. An extended navigation run timed out on the unrelated catalog item step. Live game unverified.

## 2026-11-17 Allagan Local 1.3.0.7

- Release: https://github.com/Roxyz0501/AllaganLocal/releases/tag/v1.3.0.7
- Source bc235588c7da7830f65807ca9523ceb35fe7fef5, index 1a7a5bf63c8d8d6501bb2e9adbf52adad2f0b781. Anonymous ZIP matches local package. Public repository, icon and release returned HTTP 200.
- Listed Character Archive among data sources. Character detail shows recorded play time and main scenario only. Verified with synthetic records and a headless browser. Release build and package checks passed. In-game settings UI untested.

## 2026-11-17 Allagan Local 1.3.0.8

- Release: https://github.com/Roxyz0501/AllaganLocal/releases/tag/v1.3.0.8
- Source 48af11777d76bc81bae25d5eac41b9e86866c7bc, index 91ebeed481fe9ce8fc04d6450286af52e87a14be. Anonymous ZIP matches local package. Public repository, icon and release returned HTTP 200.
- Plugin load replaces an existing verified dashboard through its graceful stop endpoint. When stopped, the site starts according to AutoStart. Host lifecycle checks, Release build and packaged runtime checks passed. Live Dalamud update untested.

## 2026-11-23 Allagan Local 1.3.0.9

- Release: https://github.com/Roxyz0501/AllaganLocal/releases/tag/v1.3.0.9
- Source 0a2267e61d6c24c987b617c3c5d5ee423ea21d88, index ae8794695becdb888b1b6d6871999497aa6a5124. Anonymous ZIP matches local build, SHA256 a9886f8d5c2d9a763cd19fbe9ed0fa053bb09936b55ed14c65c6225e8e23eb2a. Public repository, icon and release returned HTTP 200.
- Shared Information tab lists Allagan Tools, AllaganMarket, Gil Ledger and Character Archive. Both common sources match the canonical files byte for byte. Tab order tests, Release build and packaged runtime checks passed. In-game installer interaction untested.

## 2026-12-05 Allagan Local 1.3.0.10

- Release: https://github.com/Roxyz0501/AllaganLocal/releases/tag/v1.3.0.10
- Source 58531ebaad1a2da12771976c8d3eab1415465d71, shared index 153436fe44d78b39d3ca2d3c448593661bf83c10. Public ZIP matched the local build (SHA256 46d029320d58a36407c764d55ebf2cc38aeafe5c4bcc49a61067ea5ffb0df679). Public repository, tag, icon and index verified.
- 84 regression tests passed. Browser checks covered five JST windows, character and list metrics, empty periods and a two-item player-to-retainer move with unchanged family quantity and both signed location changes. Packaged server and seven dictionaries verified. Live game update untested.

## 2026-12-05 Allagan Local 1.3.0.11

- Release https://github.com/Roxyz0501/AllaganLocal/releases/tag/v1.3.0.11. Source a3c625679fe1675098a4d909024fbc7a100c4021, index 2ec4581f3bfe2f8f5d88b55f7e1cff106f7d50ae. Public ZIP matches local package, SHA256 b0eb0c577ba95f3f0c34bfe16453ff9c5ba0487b0990e4b291ac11a998b0479d.
- 85 regression tests passed. Browser verified a zero-net transfer row, both signed storage changes and hiding the row again. Packaged runtime and public distribution verified. Live Dalamud update untested.

## 2026-12-12 Allagan Local 1.3.0.12

- [Release](https://github.com/Roxyz0501/AllaganLocal/releases/tag/v1.3.0.12) · [Source](https://github.com/Roxyz0501/AllaganLocal/commit/e58550be5474579ddedd24a153ae9c1f63b8c51c) · [Shared index](https://github.com/Roxyz0501/DalamudPluginRepo/commit/55559029ef8c3706a9b7e5cf8ecc5a42a17241c5). The update preserved the other 18 entries. The 38,233,325-byte ZIP matched the local package and release digest (SHA-256 ac99451a06f6141ede28211aa7ba39fe8887c1352f594fe04c6fe0849f9cc1fb).
- All measurements used isolated synthetic data, local loopback and Node 24.21.0. The comparison used the 1.3.0.11 and 1.3.0.12 packages with 12 characters, 24 retainers, 3,600 stacks, 1,800 held item types and a 24,000-entry catalog. The targets were no repeat payload for unchanged lists, no refresh writes for unchanged observations and no duplicate range reads for concurrent clients.
- Five runs per version, alternating execution order after the first pair. The median of run medians for re-saving identical CSV content went from 63.67 ms to 8.04 ms (7 refreshes per run). The repeated catalog query went from 10.13 ms to 0.49 ms (7 requests per run). With real quantity changes, the refresh median went from 169.90 ms to 152.29 ms (5 changes per run). The latter was noisy, with run medians of 159.30–173.47 ms and 130.72–235.16 ms respectively. The final quantity was 15 in both packages.
- First responses (status/catalog/item history/list history) were 7,169/30,037/1,390/1,400 bytes before and 7,312/30,037/1,390/1,400 after. The extra status metadata identifies changes. Repeat requests went from the same full JSON bodies to HTTP 304 with zero body bytes (headers excluded). The visible catalog needed only one status check on a steady-state tick. Manual refresh kept the table nodes. A gil-only change preserved item history and an actual quantity change updated it.
- On 8 historical JST days with 600 item series, payload rows read by the latest-state loader fell from 4,800 to 600. On the last day with one changed item, origin detail read 2 rows including its baseline instead of 1,201. Four concurrent identical bounded queries read 2 rows instead of 8, all returned 17 and caused zero writes. These counts measure payloads loaded by the application, not physical disk blocks. Unchanged history writes were zero. A separate growth test recorded one event in one transaction, 145 logical bytes.
- Passed 85 Web/regression tests, 15 server lifecycle checks, 14 configuration checks, 680 localization checks and 44 font checks. Clean Release build produced no warnings or errors. Verified the packaged service, seven dictionaries, conditional responses, cancellation, recovery, JST rollover, exclusions, navigation, five date ranges and a player-to-retainer transfer with both signed legs and an unchanged total. Canonical and local standard sources kept their initial SHA-256 hashes. No live FFXIV/Dalamud session, production inventory or installed DLL was used for testing.

## 2027-01-01 Allagan Local 1.3.0.13

- [Release](https://github.com/Roxyz0501/AllaganLocal/releases/tag/v1.3.0.13) · [Source](https://github.com/Roxyz0501/AllaganLocal/commit/bb2978a1852bf13e1fa99c3ffc6c9da0110fc8f1). The public ZIP matched the 38,273,151-byte package and GitHub asset digest (SHA-256 8497bfd291b2b70decf0360b7efeec338e67d827a150a4916aa8fe0000eec546). The public source and ZIP manifests have identical bilingual listing text, version, internal name and repository and icon URLs. The [shared index](https://github.com/Roxyz0501/DalamudPluginRepo/commit/0aec6983a2f312894a1cee1e4410871805425d8c) now lists 1.3.0.13. Only eight fields in AllaganLocalPlugin changed and all 24 other entries were preserved. Verified the pinned and both public main index URLs against the source and downloaded ZIP, including both listing texts and all three download links.
- The Commands tab uses the registered /allaganlocal input and the existing seven command-help translations. The three shared files in the tag match the canonical files byte for byte. All four font subsets cover the text returned by GetFontText and the additional plugin labels.
- Clean locked Release build completed without warnings or errors. The offline ImGui harness passed 88 checks for tab order, language switching, three columns and copying only on click. Passed 86 regression tests, 680 localization checks, 44 font checks, 14 persistence checks and 15 host lifecycle checks. After transient disk delays, the original package smoke test and full regression suite both passed within their normal time limits. Live Dalamud, the Windows clipboard and installed plugin updates were not tested.
