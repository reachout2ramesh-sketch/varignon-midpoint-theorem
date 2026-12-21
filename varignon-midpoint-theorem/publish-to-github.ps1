$ErrorActionPreference = 'Stop'

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  throw 'Git is required. Install Git, reopen PowerShell, and run this script again.'
}
if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
  throw 'GitHub CLI is required. Install it from https://cli.github.com/, run gh auth login, then run this script again.'
}

gh auth status | Out-Host
if ($LASTEXITCODE -ne 0) {
  throw 'GitHub CLI is not authenticated. Run gh auth login, then run this script again.'
}

if (-not (Test-Path '.git')) { git init }
git add .
if ($LASTEXITCODE -ne 0) { throw 'Could not stage the project files.' }
$pending = git status --porcelain
if ($pending) {
  git commit -m 'Create Varignon geometry study site'
  if ($LASTEXITCODE -ne 0) { throw 'Could not create the Git commit.' }
}

gh repo create varignon-midpoint-theorem --public --source . --remote origin --push
if ($LASTEXITCODE -ne 0) {
  throw 'GitHub repository creation or push failed. Check whether the repository already exists, then follow the manual steps in README.md.'
}
