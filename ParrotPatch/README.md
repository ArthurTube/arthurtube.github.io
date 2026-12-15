# ParrotPatch 1.0 RC5 — integration revision C (experimental)
Created by Arthur Tube © 2026

Native compatibility launcher for Mindmaker Prody Parrot 2.0 Value Edition. No VM or replacement engine. Revision C adds direct import of the privately held Phase 16 archive; no proprietary DLLs are distributed.

After reinstalling the original application, close all Mindmaker processes normally. Extract this RC5 setup ZIP to a trusted local folder. In administrator CMD (same account), from that folder run:

```
ParrotPatch_RC5_Setup.exe repair-animation "C:\YourPrivateBackup\ProdyParrot_Phase16_AnimChar_Repair.zip"
```

Use the actual location of your authorized Phase 16 ZIP. The installer verifies both DLL hashes in the ZIP and the installed supported application, requests YES, preserves the original DLL backup and verifies the replacement. No old archive scripts run. An already repaired installation is left unchanged. For combined repair and launcher setup, use `install` instead of `repair-animation` with the same ZIP argument. If any check fails, stop; do not force replacement.

Run `ParrotPatch_RC5_Setup.exe audit` afterward. Expected `PHASE16_REPAIR_PRESENT`; existing V2.4.4 hash should remain unchanged. Launch in NORMAL CMD with `"%LOCALAPPDATA%\ParrotPatch\ParrotPatch.cmd" run`. Test actual speech, animation, training, persistence and shutdown. `rollback-animation` uses the verified original RC5 backup; see guide. No Windows runtime testing was performed here. Fatal-error prevention is not established.

Build: Go 1.23.2; `go test ./...`; `GOOS=windows GOARCH=amd64 CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o ParrotPatch_RC5_Setup.exe .` (Linux syntax). Unsigned.


OPTIONAL PHASE 16 POWERSHELL HELPER (website packaging update)
Apply-Phase16.ps1 is a new wrapper for the existing RC5 Revision C repair-animation command, not the original standalone Phase 16 binary-replacement script. No new installer binary or RC6 has been created.
Extract the setup ZIP. Keep the helper next to the matching RC5 executable. Place your authorized local ProdyParrot_Phase16_AnimChar_Repair.zip in that folder or provide its path when prompted. Close Mindmaker applications normally. Open administrator PowerShell under your usual account in the extracted setup folder, then run:
    .\Apply-Phase16.ps1
The helper verifies the RC5 executable checksum, invokes its existing repair import with user confirmation, then runs the audit. The RC5 import verifies the repair hashes and maintains its own backup. Check the output for PHASE16_REPAIR_PRESENT. No proprietary DLLs or repair archive are included. If PowerShell blocks the helper, use the documented RC5 CMD import instead; do not change execution policy. To undo an RC5-imported repair, use the RC5 rollback-animation command as documented above. Do not use the old standalone rollback for an RC5 import. Windows execution of the new wrapper and clean-installation compatibility remain unverified.
