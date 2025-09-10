# Sessionize Auth Demo Setup Script for Windows

Write-Host "🚀 Setting up Sessionize Auth Demo..." -ForegroundColor Green

# Check if Node.js is installed
try {
    $nodeVersion = node -v
    Write-Host "✅ Node.js $nodeVersion detected" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js is not installed. Please install Node.js 16+ first." -ForegroundColor Red
    exit 1
}

# Check Node.js version
$versionNumber = [int]($nodeVersion -replace 'v(\d+)\..*', '$1')
if ($versionNumber -lt 16) {
    Write-Host "❌ Node.js version 16+ is required. Current version: $nodeVersion" -ForegroundColor Red
    exit 1
}

# Install demo dependencies
Write-Host "📦 Installing demo dependencies..." -ForegroundColor Yellow
Set-Location demo
npm install

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Demo dependencies installed successfully" -ForegroundColor Green
} else {
    Write-Host "❌ Failed to install demo dependencies" -ForegroundColor Red
    exit 1
}

# Build the main library
Write-Host "🔨 Building Sessionize Auth library..." -ForegroundColor Yellow
Set-Location ..
npm run build

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Library built successfully" -ForegroundColor Green
} else {
    Write-Host "❌ Failed to build library" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "🎉 Setup complete! You can now run the demo:" -ForegroundColor Green
Write-Host ""
Write-Host "  npm run demo:dev" -ForegroundColor Cyan
Write-Host ""
Write-Host "Then open http://localhost:3000 in your browser" -ForegroundColor Cyan
Write-Host ""
Write-Host "Demo credentials:" -ForegroundColor Yellow
Write-Host "  Email: demo@example.com" -ForegroundColor White
Write-Host "  Password: password" -ForegroundColor White
Write-Host ""
