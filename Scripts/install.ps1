param([string]$repo)

if (-not $repo) {
    Write-Host "Usage: install <repo-name>"
    Write-Host "Options: backend | nextjs | react ."
    exit 1
}

switch -regex ($repo) {

    # ---------- BACKEND ----------
    '^backend$' {
        $gitUrl = 'https://github.com/luffy-studio/install_backend.git'
        $dir = Join-Path $PWD.Path 'backend'
        
        if (-not (Test-Path $dir)) {
            Write-Host "Cloning backend repository..."
            git clone $gitUrl $dir
        } else {
            $answer = Read-Host "The folder already exists. Pull latest changes? (y/n)"
            if ($answer -match '^[Yy]') {
                Push-Location $dir
                git pull origin main
                Pop-Location
            }
        }

        # Install dependencies
        if (Test-Path (Join-Path $dir 'package.json')) {
            Write-Host "Installing npm dependencies..."
            Push-Location $dir
            npm install
            Pop-Location
        }

        code $dir
        Write-Host " Backend setup complete!"
    }

    # ---------- NEXT.JS ----------
    '^nextjs$' {
        $projectName = Read-Host "Enter your Next.js project name"
        $dir = Join-Path $PWD.Path $projectName

        if (Test-Path $dir) {
            Write-Host "The folder '$projectName' already exists. Choose a different name."
            exit 1
        }

        Write-Host "Creating new Next.js app '$projectName'..."
        npx create-next-app@latest $projectName

        if ($LASTEXITCODE -ne 0) {
            Write-Host " Failed to create Next.js app."
            exit 1
        }

        code $dir

        Write-Host " Next.js app '$projectName' created successfully!"
        Write-Host "To start your app, run:"
        Write-Host "cd $projectName"
        Write-Host "npm run dev"
    }

    # ---------- REACT (VITE) ----------
    '^react.*$' {
        $projectName = Read-Host "Enter your React app name"
        $dir = Join-Path $PWD.Path $projectName

        if (Test-Path $dir) {
            Write-Host "The folder '$projectName' already exists. Choose a different name."
            exit 1
        }

        # Extract variant from repo name (like react_ts → ts)
        $variant = ''
        if ($repo -match 'react_(.*)') {
            $variant = $Matches[1]
        }

        # Show variant menu if none provided
        if (-not $variant) {
            Write-Host ""
            Write-Host "Choose a React + Vite variant:"
            Write-Host "──────────────────────────────────"
            Write-Host "1. TypeScript + React Compiler  = TS"
            Write-Host "2. TypeScript + SWC             = ts"
            Write-Host "3. JavaScript                   = js"
            Write-Host "4. JavaScript + React Compiler  = JS"
            Write-Host "5. JavaScript + SWC             = JSs"
            Write-Host "6. React Router v7              = v7"
            Write-Host "7. TanStack Router              = TSR"
            Write-Host "──────────────────────────────────"
            $variant = Read-Host "Enter your choice (TS, ts, js, JS, JSs, v7, TSR)"
        }

        # Determine Vite template based on variant
        switch ($variant) {
            'TS'   { $template = 'react-swc-ts' }
            'ts'   { $template = 'react-ts' }
            'js'   { $template = 'react' }
            'JS'   { $template = 'react-swc' }
            'JSs'  { $template = 'react-swc' }
            'v7'   { $template = 'react-router' }
            'TSR'  { $template = 'react-ts' }
            default { $template = 'react' }
        }

        Write-Host ""
        Write-Host "Creating new React app using Vite ($variant variant)..."
        npx create-vite@latest $projectName -- --template $template

        if ($LASTEXITCODE -ne 0) {
            Write-Host " Failed to create React (Vite) app."
            exit 1
        }

        Push-Location $dir
        Write-Host "Installing dependencies..."
        npm install
        Pop-Location

        code $dir
        Write-Host " React (Vite) app '$projectName' created successfully with variant '$variant'!"
        Write-Host "To start your app, run:"
        Write-Host "cd $projectName"
        Write-Host "npm run dev"
    }

    default {
        Write-Host "Unknown repo name: $repo"
        exit 1
    }
}
