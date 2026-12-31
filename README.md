# Allagan Local

Author: **Roxyz0501**. New standalone Dalamud plugin.

[日本語の導入案内](README.ja.md)

Starts the bundled local inventory website when the plugin loads. Type `/allaganlocal` to open the settings window. Choose **Settings → Open dashboard** to launch the browser. The copy icon in **Commands** copies the command without running it. There are no scheduled Windows tasks and no polling console windows.

## Installation and data

### データ取得元の前提

- **Allagan Tools（InventoryTools）**：所持品・所持金データの取得に必要です。
- **AllaganMarket**：マーケット販売履歴を利用する場合に必要です。
- 設定の「データ取得元プラグイン」で、それぞれの **未導入／導入済み・停止中／導入済み・稼働中** とバージョンを確認できます。Dalamud の導入一覧から判定します。
- 導入だけでなく、取得元プラグインがデータを記録・保存している必要があります。停止中・未導入でも、過去の保存済みデータは閲覧できます。

Allagan Tools is a prerequisite for collecting inventory and gil data. AllaganMarket is additionally required for market sales history. Settings show each source's installed/running state and version using Dalamud's plugin inventory. Installation alone does not create saved data.

This is an initial public preview. In-game acceptance remains unverified. Install through the shared custom repository: https://raw.githubusercontent.com/Roxyz0501/DalamudPluginRepo/main/repo.json . For developer installation: Extract the complete ZIP into a dedicated directory and add `AllaganLocalPlugin.dll` through Dalamud's developer plugin settings. Do not copy the DLL alone: `web/` and `runtime/` are required. API level: 15; runtime: .NET 10 Windows. The official Node.js Windows x64 runtime and its license are bundled.

The default data directory is `server-data` under the plugin's configuration directory, separate from the installation. Updates do not replace it. On a fresh installation, open the website's Connection and data settings and update the item catalog. Allagan Tools must have saved inventories before inventory data is available. AllaganMarket is optional and supplies sales history.

To use an existing Allagan Local installation, enter its **data** directory in plugin settings, save, stop the standalone server, then reload the plugin. Do not point two servers at the same data directory. On plugin load, a running dashboard is restarted with the loaded version.

Start on plugin load is enabled by default. Restart stops and replaces the owned server, or starts it if stopped. The plugin verifies the running dashboard before requesting a graceful stop. The website keeps running after plugin unload or game exit; the next plugin session restarts the existing server even if automatic startup is disabled. It stops on Windows shutdown or when explicitly terminated. Automatic crash recovery runs only while the plugin is loaded. Unexpected server exits are logged and retried after 5 seconds (up to 5 retries per plugin session). It only listens on loopback. Server output and errors are written to `dashboard.log` in the data directory. Market and Lodestone updates remain explicit website operations.

## Languages and tags

Use the independent **Language settings** tab to select Japanese, English, German, French, Korean, Simplified Chinese or Traditional Chinese. The first load resolves an unset/invalid language from the game, then Dalamud UI, then English, and saves the concrete choice. Existing English/Japanese and later manual choices are preserved across reloads and character changes. No Auto setting is stored. There is no public launcher-language API in the targeted SDK, so that stage is omitted.

Changing the language updates open dashboard pages without reloading or losing input. The website also has a native-language selector. On first migration, an existing explicit browser choice is preserved; a later Config change takes precedence. Opening the website with the plugin's button explicitly applies its Config choice. Subsequent website choices persist until the next Config change. Game item names and game-derived categories currently use the Japanese catalog, independently of interface language; user-created names are not translated. This language support does not assert that the same Dalamud build runs on every regional game client.

Bundled, renamed Noto CJK subsets provide Japanese, Korean, Simplified Chinese and Traditional Chinese glyphs for plugin-owned UI. Browsers fall back to system fonts for game/user data outside the subset. See [localization implementation and verification](LOCALIZATION_IMPLEMENTATION.md).

Main characters are configured with the **Main** tag on each character's page. No specific character is built into the plugin. Tag ordering: Main, Alt (number order), Submarine, untagged. Multiple tags are allowed; Alt takes precedence over Submarine.

## Build

`dotnet build -c Release` requires the installed Dalamud API 15 development assemblies. Run `prepare-runtime.ps1` to download and checksum-verify the official Node.js x64 runtime, then run `package.ps1`. The packager uses an explicit allowlist and never copies site `data/`, histories, portraits, user configuration or logs. The complete website source is included in `web/`. Generate Web resources using `node build-locales.mjs`. Fonts are committed; after adding UI characters, install fontTools 4.66.1, run `prepare-fonts.ps1` (pinned, checksum-verified sources), and inspect `fonts/coverage.json`.

Source and issues: https://github.com/Roxyz0501/AllaganLocal . This preview has managed, local-server and browser verification. Native in-game rendering and operation remain unverified.

## Optional support

Support is optional: [Roxyz0501 on Ko-fi](https://ko-fi.com/roxyz0501).

See THIRD_PARTY_NOTICES.md for integration references and third-party terms.

Referenced integrations by Critical-Impact: [Allagan Tools](https://github.com/Critical-Impact/InventoryTools) (GPL-3.0), saved inventory CSV and character metadata; [CriticalCommonLib](https://github.com/Critical-Impact/CriticalCommonLib) (GPL-3.0), CSV layout and inventory category conventions; [AllaganMarket](https://github.com/Critical-Impact/AllaganMarket) (AGPL-3.0), saved sales records. Their plugin code and binaries are not bundled.


Version 1.0.0.0 uses the canonical Language settings and Support tabs. Change the global language in Language settings; the web language selector and live synchronization remain available. Native in-game acceptance remains unverified.

## Purchase history and CSV export

Purchase history reads the Gil Ledger (MarketLedger) SQLite database in read-only mode. Browse totals or individual characters from History or character details, with search, source/world/quality/date/amount filters, sorting and daily/monthly/cumulative charts. Excluded characters are omitted. Unknown tax stays unknown; unclassified expenses and transfers are not included in default purchase totals.

CSV export supports column selection/order and multiple named presets stored in this browser. Display columns are selected initially. Paged data can export the current page or all filtered rows; rendered-table sources export only the displayed table. Choose inventory/storage sources for complete storage exports. Files use UTF-8 with BOM; export stops if the underlying revision changes between pages.

Purchase history interoperates with [Gil Ledger / MarketLedger](https://github.com/Roxyz0501/MarketLedger) by Roxyz0501 (MIT), reading its saved SQLite schema without bundling its code or binaries.

Job levels are retrieved by the explicit Lodestone refresh action and cached locally. Character details show the last successful job list above currencies; directory badges count capped combat jobs, including the limited job at its own cap but excluding base classes, crafting and gathering. Directory responses carry only summaries; full job rows are returned for the selected character. Website Stop/Restart can adopt a verified existing bundled server, including an older installed version. Game exit continues to preserve the website.

## Persistence / 保存方式 (1.3)

Settings save changed content every 60 seconds and flush on logout/unload. Up to 60 seconds of unsaved settings may be lost in a crash. Three validated backups are retained. History uses JST daily SQLite journals; original legacy files are preserved during automatic, idempotent migration on the next server start. Do not downgrade to the legacy history writer after new records have been created.

設定は60秒ごとの変更時保存、ログアウト・終了時フラッシュ、正常3世代バックアップに対応します。履歴はJSTの日別差分保存です。旧履歴は次回のサーバー起動時に検証しながら移行し、元ファイルを保持します。実行中の旧1.2サーバーは更新前に旧プラグインの「停止」で終了してください。詳細は [保存処理の検証記録](PERSISTENCE_IMPLEMENTATION.md) を参照してください。
