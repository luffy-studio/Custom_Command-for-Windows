param([string]$command)

if (-not $command) {
    Write-Host "Usage: luffy <command>"
    Write-Host ""
    Write-Host "Available commands:"
    Write-Host "  luffy backup      → Backup a folder"
    Write-Host "  luffy restore     → Restore from backup"
    Write-Host "  luffy info        → Show system info"
    Write-Host "  luffy log         → View recent logs"
    Write-Host "  luffy chill       → Fun surprise"
    exit 1
}

switch ($command) {

    # ---------- BACKUP ----------
    'backup' {
        $source = Read-Host "Enter folder path to backup"
        if (-not (Test-Path $source)) {
            Write-Host "Folder not found."
            exit 1
        }

        $backupDir = "$env:USERPROFILE\LuffyBackups"
        if (-not (Test-Path $backupDir)) {
            New-Item -ItemType Directory -Path $backupDir | Out-Null
        }

        $timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
        $zipFile = Join-Path $backupDir ("backup_$timestamp.rar")

        Write-Host "Creating backup..."
        if (Get-Command "rar" -ErrorAction SilentlyContinue) {
            rar a -r $zipFile $source | Out-Null
        } elseif (Get-Command "7z" -ErrorAction SilentlyContinue) {
            7z a $zipFile $source | Out-Null
        } else {
            Write-Host "No compression tool found. Please install WinRAR or 7-Zip."
            exit 1
        }

        Write-Host "Backup created at: $zipFile"
    }

    # ---------- RESTORE ----------
    'restore' {
        $backupDir = "$env:USERPROFILE\LuffyBackups"
        if (-not (Test-Path $backupDir)) {
            Write-Host "No backup directory found."
            exit 1
        }

        $backups = Get-ChildItem -Path $backupDir -Filter "*.rar"
        if ($backups.Count -eq 0) {
            Write-Host "No backups found."
            exit 1
        }

        Write-Host "Available backups:"
        $i = 1
        foreach ($b in $backups) {
            Write-Host "[$i] $($b.Name)"
            $i++
        }

        $choice = Read-Host "Enter the number to restore"
        if ($choice -lt 1 -or $choice -gt $backups.Count) {
            Write-Host "Invalid selection."
            exit 1
        }

        $selectedBackup = $backups[$choice - 1].FullName
        $restorePath = Read-Host "Enter restore destination path"

        if (-not (Test-Path $restorePath)) {
            New-Item -ItemType Directory -Path $restorePath | Out-Null
        }

        Write-Host "Restoring backup..."
        if (Get-Command "rar" -ErrorAction SilentlyContinue) {
            rar x $selectedBackup $restorePath | Out-Null
        } elseif (Get-Command "7z" -ErrorAction SilentlyContinue) {
            7z x $selectedBackup -o"$restorePath" | Out-Null
        } else {
            Write-Host "No extraction tool found. Please install WinRAR or 7-Zip."
            exit 1
        }

        Write-Host "Backup restored to: $restorePath"
    }

    # ---------- INFO ----------
    'info' {
        Write-Host "Luffy Utility Script"
        Write-Host "Version: 1.0"
        Write-Host "User: $env:USERNAME"
        Write-Host "System: $env:COMPUTERNAME"
        Write-Host "PowerShell Version: $($PSVersionTable.PSVersion)"
        Write-Host "OS: $([System.Environment]::OSVersion.VersionString)"
    }

    # ---------- LOG ----------
    'log' {
        Write-Host "Recent Luffy activity logs (to be implemented later)."
    }

    # ---------- CHILL ----------
    'chill' {
        Write-Host "Relax... Even pirates need a break."
        Start-Process "https://youtu.be/NW6Dgax2d6I?si=gRdfn5xQCDdd-LyF"
    }

    default {
        Write-Host "Unknown command: $command"
        Write-Host "Use 'luffy' with no arguments to see available commands."
    }
}
