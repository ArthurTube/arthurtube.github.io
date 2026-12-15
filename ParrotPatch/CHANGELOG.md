# Changelog
## 1.0 RC5 — experimental development candidate
- Recovered Phase 14 by internal README; 10 phases located.
- Added SHA-256 and x86 PE inventory for the known Parrot executable, animation and selected speech dependencies.
- Added explicit local import and rollback for the previously recovered Phase 16 animation repair; no DLL bundled.
- Preserved RC4 launcher, optional WinGet/GFlags and existing PageHeap configuration workflow.
- Added previous launcher backup and optional current-user shortcuts.
- Added recovered-phase inventory, fatal-error investigation summary and clean-install validation guide.
- Windows runtime and end-to-end repair remain unverified; no new speech engine correction.
## RC4
- Existing repaired Windows 11 installation reported working startup and custom training; fresh installation unverified.

## RC5 integration revision B (same release number)
- Integrated Phase 14 required core-file preflight in the EXE audit/install/verify paths; missing, empty and non-x86 files identified before setup.
- Added optional local restoration of six hash-matched original ASR components, only when absent. Existing files, including empty placeholders, are preserved; no automatic replacement of modified speech DLLs.
- Reviewed 29 distinct top-level/nested ZIP archives; located no usable windspli.dll or Rec1532.exe in those archive entries. The old ASR backup contains zero-byte placeholders.
- Added offline positive/negative tests for preflight and absent-file recovery. Existing installer behavior retained otherwise; Windows testing remains outstanding.

## RC5 revision C
- Added direct import of the existing private Phase 16 ZIP using exact member names, sizes and SHA-256 checks. Never executes historical scripts or extracts other entries.
- Existing `repair-animation` accepts a ZIP or DLL; `install` accepts an optional explicit local archive/DLL and verifies post-import state before launcher setup. Consent and original backup remain required.
- Seven offline tests passed, including private archive staging and cleanup; Windows runtime untested.
- Latest user audit confirms the original animation baseline and the recorded V2.4.4 windspli hash. Neither speech DLLs nor profiles are changed by animation import.

## RC5 Revision D — 2026-12-14
- Add suite discovery and explicit native launch commands for unique x86 candidates; do not guess a standalone Treasure Chest executable.
- Add per-user companion application shortcuts with unrelated shortcuts preserved.
- Detect adjacent private Phase 16 ZIP when double-click setup sees the original animation baseline; retain explicit repair confirmation and existing verified local import.
- Do not enable automatic public repair downloads without redistribution permission.
- Revision C user logs confirm the local repair import passed and the subsequent launch worked. Revision D Windows runtime not tested.
