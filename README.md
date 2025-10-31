# Custom Install Command for Windows

A simple PowerShell script system that lets you quickly clone, setup, and open project repositories using a custom `install` command from anywhere in your terminal.

## 🎯 What This Does

Instead of manually cloning repos, installing dependencies, and opening VS Code every time, you can now simply type:

```bash
install backend
```

This will automatically:
- Clone the repository (if not already cloned)
- Pull latest changes (if folder exists)
- Open the project in VS Code
- Install npm dependencies (if `package.json` exists)

## 📋 Prerequisites

- **Git** installed and added to PATH
- **Node.js & npm** (if working with Node projects)
- **VS Code** with `code` command available in PATH
- **Windows PowerShell** or Command Prompt

## 🚀 Installation Steps

### Step 1: Create Scripts Folder

Create a folder to store your custom scripts:

```bash
mkdir C:\scripts
```

**Why?** This provides a clean, predictable location for Windows to find your custom commands.

### Step 2: Create the PowerShell Script

Create a file named `install.ps1` inside `C:\scripts\` with the following content:

```powershell path=null start=null
param([string]$repo)

if (-not $repo) {
    Write-Host "Usage: install <repo-name>"
    exit 1
}

switch ($repo) {
    'backend' {
        $gitUrl = '< typeyou personal github url that you wamt >'
        $dir = Join-Path $PWD.Path 'backend'
    }
    default {
        Write-Host "Unknown repo name: $repo"
        exit 1
    }
}

if (-not (Test-Path $dir)) {
    Write-Host "Cloning repository..."
    git clone $gitUrl $dir
} else {
    $answer = Read-Host "The folder already exists. Pull latest changes? (y/n)"
    if ($answer -match '^[Yy]') {
        Push-Location $dir
        git pull origin main
        Pop-Location
    }
}

# Open folder in VS Code
code $dir

# If package.json exists, install npm dependencies
if (Test-Path (Join-Path $dir 'package.json')) {
    Write-Host "Installing npm dependencies..."
    Push-Location $dir
    npm install
    Pop-Location
}

Write-Host "Done!"
```

**What it does:**
- Accepts a repository name as a parameter
- Maps the name to a Git URL
- Clones or updates the repository
- Opens it in VS Code
- Installs npm dependencies if needed

### Step 3: Create the Batch Wrapper

Create a file named `install.bat` inside `C:\scripts\` with this content:

```batch
@echo off
powershell -ExecutionPolicy Bypass -File "C:\scripts\install.ps1 (for refrence this is the path where ths file is saved )" %*
```

**Why?** Windows can't execute `.ps1` files directly from the command line, but `.bat` files can. This batch file acts as a launcher that calls your PowerShell script.

### Step 4: Add Scripts Folder to PATH

1. Press **Windows + S** and search for **"Environment Variables"**
2. Open **"Edit the system environment variables"**
3. Click **"Environment Variables..."** button
4. Under **"User variables"**, find and select **"Path"**
5. Click **"Edit..."**
6. Click **"New"** and add: `C:\scripts`
7. Click **"OK"** on all windows to save
8. **Close and reopen your terminal** for changes to take effect

**Why?** This tells Windows to search `C:\scripts` when you type any command, making `install` available globally.

### Step 5: Enable PowerShell Script Execution

If you encounter script execution errors, run this command once in PowerShell (as Administrator or normal user):

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned -Force
```

**Why?** Windows blocks PowerShell scripts by default for security. This command safely enables locally-created scripts to run.

## 🧪 Testing

Open a new terminal window and run:

```bash
install backend
```

If successful, you should see the repository being cloned, VS Code opening, and dependencies installing.

## 🔧 Adding More Repositories

To add support for more repositories, edit `C:\scripts\install.ps1` and add new cases in the `switch` statement:

```powershell path=null start=null
switch ($repo) {
    'backend' {
        $gitUrl = 'https://github.com/your_org/install_backend.git'
        $dir = Join-Path $PWD.Path 'backend'
    }
    'frontend' {
        $gitUrl = 'https://github.com/your_org/frontend.git'
        $dir = Join-Path $PWD.Path 'frontend'
    }
    'mobile' {
        $gitUrl = 'https://github.com/your_org/mobile-app.git'
        $dir = Join-Path $PWD.Path 'mobile'
    }
    default {
        Write-Host "Unknown repo name: $repo"
        exit 1
    }
}
```

## 🔄 Alternative: PowerShell Profile Function (Optional)

If you prefer using PowerShell exclusively, you can add a function to your PowerShell profile instead:

1. Open your PowerShell profile:
   ```powershell
   notepad $PROFILE
   ```

2. Add this function:
   ```powershell
   function install {
       & "C:\scripts\install.ps1" @Args
   }
   ```

3. Save and reload your profile:
   ```powershell
   . $PROFILE
   ```

**Note:** This method only works in PowerShell, not in Command Prompt.

## 🛠️ How It Works Behind the Scenes

When you type `install backend`:

1. Windows searches all directories in your **PATH** variable
2. Finds `C:\scripts\install.bat`
3. Executes the batch file
4. The batch file launches PowerShell with the script: `install.ps1 backend`
5. PowerShell runs your script logic:
   - Clones/updates the repository
   - Opens VS Code
   - Installs dependencies

## 📝 Customization Ideas

- Add support for different branches: `install backend dev`
- Add project templates: `install new-react-app my-app`
- Add database setup scripts
- Add Docker container startup
- Add environment variable setup

## ⚠️ Troubleshooting

**Command not found**
- Ensure `C:\scripts` is in your PATH
- Restart your terminal after adding to PATH

**Script cannot be loaded**
- Run: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned -Force`

**Git/Code/npm not recognized**
- Ensure Git, VS Code, and Node.js are installed and in your PATH

## 📄 License

Feel free to modify and use this script for your personal or team projects!
