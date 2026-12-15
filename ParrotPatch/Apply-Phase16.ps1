# ParrotPatch 1.0 RC5 Revision C - optional Phase 16 import helper
# Created by Arthur Tube (2026). No proprietary binaries included.
# Run in elevated Windows PowerShell under the same user account.
param([string]$Archive)
$ErrorActionPreference = 'Stop'
$identity = [Security.Principal.WindowsIdentity]::GetCurrent()
$principal = New-Object Security.Principal.WindowsPrincipal($identity)
if (-not $principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
    throw 'Open PowerShell as administrator under your usual Windows account.'
}
$setup = Join-Path $PSScriptRoot 'ParrotPatch_RC5_Setup.exe'
if (-not (Test-Path -LiteralPath $setup -PathType Leaf)) {
    throw 'Place this helper beside the verified RC5 Revision C setup executable.'
}
if ((Get-FileHash -LiteralPath $setup -Algorithm SHA256).Hash.ToLowerInvariant() -ne '44fb04a85966a009e4905968f3eb70eda575afaaa024ad305a278d0cf4dbcbe4') {
    throw 'Setup checksum mismatch. Use the matching RC5 Revision C executable.'
}
if (Get-Process -Name Parrot,TextAssist,VoiceAssist -ErrorAction SilentlyContinue) {
    throw 'Close Prody Parrot, TextAssist and VoiceAssist normally first.'
}
if (-not $Archive) {
    $local = Join-Path $PSScriptRoot 'ProdyParrot_Phase16_AnimChar_Repair.zip'
    if (Test-Path -LiteralPath $local -PathType Leaf) { $Archive = $local }
    else { $Archive = Read-Host 'Path to your authorized local Phase 16 ZIP' }
}
if ([string]::IsNullOrWhiteSpace($Archive)) { throw 'No archive selected. No changes made.' }
$Archive = $Archive.Trim().Trim('"')
$item = Get-Item -LiteralPath $Archive
if ($item.PSIsContainer -or $item.Extension -ne '.zip') { throw 'Select a local Phase 16 ZIP file.' }
Write-Host 'Optional experimental repair. RC5 verifies the archive and requests confirmation.'
& $setup repair-animation $item.FullName
if ($LASTEXITCODE -ne 0) { throw "RC5 repair did not complete (exit code $LASTEXITCODE). Review the setup output." }
& $setup audit
if ($LASTEXITCODE -ne 0) { throw "RC5 audit returned exit code $LASTEXITCODE. Review the report." }
Write-Host 'Review the installed animation status above. Runtime testing is still required.'
