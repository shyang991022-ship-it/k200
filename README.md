# K200 Pulse

Read-only market monitor and FIA research workspace. Starts offline. Settings provides a labelled synthetic demo and read-only gateway connection. FIA research files remain in browser memory; no live FIA delivery is implemented. Formal and research regimes remain separate.

Optional quotes.usdkrw uses the existing quote schema (KRW per USD). Daily CSV/API may include usdkrw; old CSVs remain valid. Producers must align observations to values available before the decision cutoff. The browser does not certify point-in-time provenance.

Run `node tests/pro-workspace.test.cjs` and `node tests/research-contract.test.cjs`. These are contract tests, not real-browser or live gateway tests.

Validation provides a recent forecast/outcome ledger with HIGH/MID/LOW filtering. The chosen evaluation cutoff controls visibility of actual outcomes. The history filter does not change aggregate performance. Missing and not-yet-available outcomes are shown as unevaluated. No trading returns are inferred.

Performance v2 adds an optional NDX raw-return-sign baseline. Compare FIA and NDX on the same matured jointly directional subset, displaying sample coverage, percentage-point difference and discordant hits by grade. V1 files remain supported; no benchmark is imputed.

The default UI uses a light research-terminal palette (white panels, navy accent, green positive and red negative). Standalone replay uses the same visual conventions. Research qualifiers and data-state distinctions are preserved.

Optional private research sync: enter an approved HTTPS research gateway origin and bearer token in the FIA tab. The client requests /api/v1/research/latest every 60 seconds while the page is open, verifies the complete package before rendering, keeps the last valid snapshot on failed refresh, and labels the source as historical research. Stop or manual file import disables sync; tokens are session-memory only. No live forecast publication is enabled.

Beta feedback is explicit only: category, 1–5 rating, optional message. Submit requires connected private research server with feedback route enabled; local JSON export is available without a connection. No automatic telemetry, account identity, tokens or research data in the feedback payload. Server retention and rate limits require operator configuration.

Market outlook now separates research MA default/sub-regime, persistence agreement,
ER5/20/combined and relative realized volatility from close direction and its
absolute/relative confidence. Existing research packages still load; missing
sub diagnostics, fixed regression forecasts and factor return changes are not
imputed. Factor correlations are shown only for the matching imported diagnostics.
The latest card shows the latest record; the FIA replay shows the selected record.
Formal regime is separately labelled. This is a research presentation, not a live
pre-market forecast or a strategy recommendation. Requires FIA's optional
sub-regime research package export for new fields.

Public historical beta: the market page automatically loads the allowlisted same-origin `fia-public-latest.json` on open and every five minutes while visible. No token or private research package is involved. A missing or invalid snapshot is labelled; the last valid in-session snapshot is retained. This does not enable live forecast issuance. Configure FIA's opt-in public projection and static delivery separately; no real snapshot is committed. Run `node tests/public-beta.test.cjs`.

### FIA-S sector research
Open **섹터 분석** from the market screen or `fia-sector.html`. Import the
user-only `fia.sector.user.transport.v1` JSON exported by FIA
(`write_user_transport`; 32 MiB cap, choose a shorter date range if needed).
Select decision session and observation horizon, sort RS/foreign/institution/
breadth/change, and select a sector to inspect all five change lags. Amounts
are displayed in abbreviated won units with exact original monetary strings
in the detail panel. Classification IDs are shown as supplied. Missing values
are not zero-filled. Optional original FIA market package import verifies
its SHA-256 binding; it does not assert source authenticity. No network,
token, persistent storage or actual KRX data is included in the sector view.
KOSPI regime is displayed as contextual research only, not a KOSDAQ sector
regime. Run `node tests/sector-workspace.test.cjs` for synthetic contract and
DOM interaction checks.
