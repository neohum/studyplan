# Auto commit script for study plan project
# Run this script every hour to commit changes

$timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
$message = "Auto commit at $timestamp"

# Check if there are changes
$status = git status --porcelain
if ($status) {
    git add .
    git commit -m $message
    Write-Host "Committed changes at $timestamp"
} else {
    Write-Host "No changes to commit at $timestamp"
}