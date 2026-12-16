# RC5 Launcher Guard candidate

- Add read-only existing-process check to normal CMD launch.
- Use distinct companion executable and shortcut names.
- No verified TTS repair.

# Consolidated candidate — 2026-12-15

- Remove optional debugger prompts and PageHeap enable flow from ordinary install.
- Include additional ASR presence audit at installation.
- Add verified, scoped launcher rollback and single report collection.
- Preserve previous repair actions and seven original application options.
- No new native engine fix. Not a final release.

Revision L
Added eight-file conditional ASR missing-dependency recovery and historical stream comparison tool. No changes to existing Phase 14 or Phase 16 code.

--- Previous revision documentation follows ---
## RC5 Revision K — investigation candidate
- Added private profile comparison and read-only COM inventory.
- Revalidated Phase 13–22 archives; earlier complete Phase 10–12 and V2.4.x patch bundles remain unlocated.
- No confirmed new functional compatibility repair.
- Existing preflight and animation repair preserved.

# Revision J — 2026-12-15

- Verified Revision I release manifest; retained core repairs and suite.
- Handle Win32 error 740 with explicit guidance; add consent-based native ShellExecuteExW runas launcher for only the two visual modes.
- Read-only compatibility settings inventory and token role report.
- J version labels, report filenames and companion shortcut names. Existing shortcuts and original files preserved.
- 20 offline tests passed; Windows x64 build and vet passed; one private Phase 16 test skipped. Windows runtime pending. No confirmed graphics, Engine Manager, profile or speech repair.

## Historical changes

## 2026-12-15 — RC5 Revision I

- Added explicit Classic and Modern launch paths, preserving existing compatibility settings and refusing an observed running old launcher or Parrot.
- Added hash-verified local `.aut` backups with separate installation and VirtualStore directories, no overwrite or auto-restore.
- Preserved existing repairs and seven application launch options.
- 18 offline tests passed; one private test skipped; Windows execution and critical functional fixes pending.

PARROTPATCH RC5 — REVISION H (takes precedence)
Revision H (2026-12-15): recovered Revision G source and website; validated hashes. G Windows installation and 24/24 format queries confirmed by user log. Added explicit-consent x86 WinMM microphone capture and bounded runtime-watch. Manual reversible legacy shortcut isolation and optional PageHeap comparison documented. No confirmed microphone, Hot Spot, speech recognition or animation repair. Windows execution of H and embedded C# compilation pending. Phase 14/16 unchanged.


--- HISTORICAL RECORDS ---
REVISION G — DECEMBER 15, 2026 (current addendum; takes precedence over historical text below)
PARROTPATCH 1.0 RC5 — REVISION G (experimental runtime investigation)
Created by Arthur Tube © 2026 | December 15, 2026

USER-REPORTED WINDOWS RESULTS FOR REVISION F
Windows 11 Pro x64 build 28000.3784; setup and diagnostics exit 0; seven original application paths detected. Phase 14 static preflight passed; Phase 16 and V2.4.4 hashes present. Native startup reached. Microphone button unresponsive, animation nearly frozen, Hot Spot activation immediately produces unrecoverable-error dialog. The earlier 0xC0000005 launcher report has no identified faulting module. Separate PsychApp.exe event reports 0xC0000002 in KERNELBASE.dll. These are not proof of a shared cause.

IMPLEMENTED IN G
- Original Playground launcher argument restored: /assistant "ScriptAssistantControl.ProdyParrot". This is based on the original installed shortcut in the user's Revision F report, not speculative.
- New audio-probe command runs 32-bit Windows PowerShell and queries WinMM device count and PCM mono format support (8/16 bits, several common rates) without opening or recording from an input device. Successful query does not demonstrate actual capture or Parrot permission or ASR initialization. See https://learn.microsoft.com/en-us/windows/win32/api/mmeapi/nf-mmeapi-waveinopen
- New runtime-snapshot command reports relevant processes, CPU time, working set, handle and thread counts, window responsiveness, audio services and read-only PageHeap registry hints. It does not capture memory, stacks or audio. No event or process observed is not proof of absence.
- Existing diagnostics now include Run-Parrot.exe crash event name. G-specific launcher and companion shortcuts are distinct; prior shortcuts remain for rollback.
- No changes to Phase 14, Phase 16, proprietary files, speech engine, profiles or system theme. No automatic PageHeap changes beyond existing optional installation behavior.

HISTORICAL RECOVERY
Recovered Revision F source from Library; exact SHA-256 matches F manifest. Reopened Phase 15, 18, 19, 20 archives. Phase 15 findings identify the error reporter, but both historical dumps lacked exception records. Phase 18 and 19 READMEs explicitly describe diagnostic builds and unresolved animation/speech failures. Phase 19 describes historical speech component faults, but their relationship to current Hot Spot failure is unverified. Phase 20 is a diagnostic runner, not repair. No original proprietary DLLs or older diagnostic executables included in G release. Previous recovered inventory remains as historical record. Phase 1–12 complete packages and V2.4.4 release payload remain unlocated.

WINDOWS TEST PLAN (normal, non-admin CMD, same user)
1. Close Parrot normally. Preserve existing profiles, original installation and rollback backups. Confirm Windows input meter independently using start ms-settings:sound and desktop microphone access using start ms-settings:privacy-microphone. No system theme change required.
2. Run ParrotPatch_RC5_Setup.exe version; audit; install. Do not import Phase 16 again when already detected. Keep existing PageHeap settings for the initial comparison.
3. Run ParrotPatch_RC5_Setup.exe audio-probe. Review report. The report identifies supported legacy formats, not the exact ASR requested format.
4. In one CMD launch ParrotPatch_RC5_Setup.exe launch parrot. In another normal CMD from the same extracted directory run ParrotPatch_RC5_Setup.exe runtime-snapshot once at idle, again when microphone button is unresponsive, and once before Hot Spot. If willing to reproduce the known failure, save your work, enable Hot Spot once and run runtime-snapshot and diagnostics after the dialog appears, before dismissing if possible. Do not loop repeated crashes. If system instability occurs, stop.
5. Record whether typed speech works, whether animation is responsive, whether Windows input meter moves, and exact times. Review reports for private paths before sharing. Use explorer "%LOCALAPPDATA%\ParrotPatch" to locate reports.
6. Test Playground from a normal CMD with launch playground; verify original assistant integration. Test all other companion apps separately; no functionality claim follows from detection alone.
7. Optional obsolete shortcut migration (manual, reversible): run diagnostics and review the exact shortcut targets. For a shortcut targeting old Run-Parrot.exe, back up the .lnk to a folder outside Startup before removing it from Startup (requires authorization for shared Startup). Do not delete Run-Parrot.exe or other shortcuts. Open the shared Startup folder with shell:common startup via Win+R; the user Startup folder is shell:startup. Use the current RC5 shortcut manually. Restore the backed-up .lnk to its original folder to undo. Old companion shortcuts may be retained; prefer the new RC5 G-specific ones. No automatic migration performed.
8. Compare PageHeap overhead only as a separate controlled test with official debugger tools and a recorded reversible baseline, after the immediate fault is diagnosed. Full PageHeap is diagnostic, not a permanent repair. No change is made by new probes.

LIMITATIONS
G fixes a concrete launcher argument defect, not the microphone, animation or Hot Spot engine. No Windows runtime available in build environment. PowerShell commands and WinMM query execution untested on Windows. No native component patch is justified by current evidence. No RC6. Classic/DWM rendering modes remain research only. No website deployment. Installer unsigned.

--- HISTORICAL RECORD ---
# ParrotPatch 1.0 RC5 — Revision F (diagnostic candidate)
Created by Arthur Tube © 2026 | December 15, 2026

- Added version and diagnostics commands.
- Added read-only Windows crash event, shortcut, installed launcher and graphics inventory.
- Versioned CMD banners and isolated F companion shortcut names.
- Retained Phase 14/16, V2.4.4 recognition and all seven exact app paths.
- No new graphics or speech binary repair; modes and root cause remain unverified.
- 13 offline tests passed; 1 skipped; vet and cross-build passed.

--- Revision E historical documentation below ---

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

## RC5 Revision E — 2026-12-14
- Recovered hash-matched Revision D source and latest website refresh.
- Replace recursive basename search with seven fixed installation-relative paths; reject missing, invalid, ambiguous and symbolic-link candidates.
- Correct PsychApp.exe, MailChkr.exe, and independent TrChest.exe detection; add launch treasure and Revision E companion shortcuts.
- Preserve Revision D shortcut targets and files for rollback; keep native CMD launcher and prior repair workflows unchanged.
- Revision E: 11 offline unit tests passed, one private Phase 16 archive test skipped (archive not supplied), go vet passed, Windows x64 cross-build passed. All seven paths passed synthetic PE fixture tests; this is not testing the real applications. Existing Phase 16 import, Phase 14 preflight, rollback and native CMD helper are unchanged. Exact path discovery does not establish executable authenticity or runtime behavior. No fresh-install, companion functionality, shortcuts or extended stability verified.
- Revision D setup exit code 0 at 22:25:43 on December 14, 2026 was reported by the user on the existing repaired Windows 11 installation. Phase 16 and V2.4.4 were reported present, Phase 14 preflight passed, Full PageHeap enabled, WinGet 1.30.320 detected. Original native Parrot, synthesis, recognition, training and custom commands were previously reported working. Revision E has not run on Windows.
