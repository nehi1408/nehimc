# Script tu dong tai mod tu Modrinth cho Minecraft 1.20.1 (NeoForge / Forge)
# Chay bang PowerShell:  powershell -ExecutionPolicy Bypass -File .\download_mods.ps1

$ErrorActionPreference = "Continue"
$GameVersion = "1.20.1"
$ModsDir = Join-Path $PSScriptRoot "minecraft\mods"

if (-not (Test-Path $ModsDir)) {
    New-Item -ItemType Directory -Path $ModsDir -Force | Out-Null
}

# Danh sach Modrinth slug (gom ca mod phu thuoc chinh)
$ModSlugs = @(
    # 1. Nhiem vu, Buff, Boss & Vu khi
    "curios",
    "artifacts",
    "placebo",
    "patchouli",
    "apotheosis",
    "lionfish-api",
    "l_enders-cataclysm",

    # 2. May moc, Tu dong hoa & May bay
    "create",
    "createaddition",
    "immersive-aircraft",
    "ae2",
    "sophisticated-core",
    "sophisticated-backpacks",

    # 3. Backport (1.21.x -> 1.20.1)
    "vanilla-backport",
    "trials-chambers",

    # 4. Xay dung dep & Xoa vien kinh
    "fusion-connected-textures",
    "connected-glass",
    "framedblocks",
    "macaws-bridges",
    "macaws-roofs",
    "macaws-windows",
    "macaws-doors",
    "decorative-blocks",

    # 5. Toi uu (4GB RAM / iGPU)
    "embeddium",
    "embeddium-extra",
    "textrues-embeddium-options",
    "entityculling",
    "immediatelyfast",
    "badoptimizations",
    "ferrite-core",
    "modernfix",
    "memoryleakfix",
    "saturn",
    "radium",
    "noisium",
    "clumps",
    "ai-improvements",

    # 6. Tien ich choi chung (QoL)
    "jei",
    "jade",
    "xaeros-minimap",
    "waystones",
    "balm",
    "corpse",
    "e4mc",

    # 7. Cong cu Config & Tuy bien
    "configured",
    "cloth-config",
    "architectury-api"
)

$Headers = @{
    "User-Agent" = "modpack-1.20.1-downloader/1.0 (personal-use)"
}

$Downloaded = @()
$Skipped = @()
$Failed = @()

Write-Host "=== Bat dau tai mod vao: $ModsDir ===" -ForegroundColor Cyan

foreach ($slug in $ModSlugs) {
    try {
        $url = "https://api.modrinth.com/v2/project/$slug/version?game_versions=[`"$GameVersion`"]&loaders=[`"forge`",`"neoforge`"]"
        $versions = Invoke-RestMethod -Uri $url -Headers $Headers -Method Get -TimeoutSec 20

        if (-not $versions -or $versions.Count -eq 0) {
            Write-Host "[KHONG TIM THAY] $slug (khong co ban 1.20.1 Forge/NeoForge tren Modrinth)" -ForegroundColor Yellow
            $Failed += $slug
            continue
        }

        $latest = $versions[0]
        $file = $latest.files | Where-Object { $_.primary -eq $true } | Select-Object -First 1
        if (-not $file) { $file = $latest.files[0] }

        $outPath = Join-Path $ModsDir $file.filename
        if (Test-Path $outPath) {
            Write-Host "[DA CO] $($file.filename)" -ForegroundColor DarkGray
            $Skipped += $slug
            continue
        }

        Write-Host "[TAI] $($file.filename) ..." -ForegroundColor Green -NoNewline
        Invoke-WebRequest -Uri $file.url -OutFile $outPath -Headers $Headers -TimeoutSec 60
        Write-Host " Xong!" -ForegroundColor Green
        $Downloaded += $file.filename
    }
    catch {
        Write-Host "[LOI] $slug : $($_.Exception.Message)" -ForegroundColor Red
        $Failed += $slug
    }
}

Write-Host ""
Write-Host "=== TONG KET ===" -ForegroundColor Cyan
Write-Host "Da tai moi : $($Downloaded.Count)" -ForegroundColor Green
Write-Host "Da co san  : $($Skipped.Count)" -ForegroundColor DarkGray
Write-Host "That bai   : $($Failed.Count)" -ForegroundColor Yellow
if ($Failed.Count -gt 0) {
    Write-Host "Danh sach can tai tay: $($Failed -join ', ')" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "=== MOD CHI CO TREN CURSEFORGE (Tai tay hoac qua Prism Launcher) ===" -ForegroundColor Magenta
Write-Host "- FTB Quests   : https://www.curseforge.com/minecraft/mc-mods/ftb-quests-forge"
Write-Host "- FTB Library  : https://www.curseforge.com/minecraft/mc-mods/ftb-library-forge"
Write-Host "- FTB Teams    : https://www.curseforge.com/minecraft/mc-mods/ftb-teams-forge"
Write-Host "- KubeJS (tuy chon): https://www.curseforge.com/minecraft/mc-mods/kubejs"
