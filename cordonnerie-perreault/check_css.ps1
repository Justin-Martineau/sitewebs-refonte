$content = Get-Content 'C:\Users\justi\OneDrive\Documents\Site Webs\cordonnerie-perreault\css\styles.css' -Encoding UTF8 -Raw
$open = 0
$lines = $content -split "\r?\n"
for ($i = 0; $i -lt $lines.Count; $i++) {
    $line = $lines[$i]
    $open += ($line -replace '[^{]', '').Length
    $open -= ($line -replace '[^}]', '').Length
    if ($open -lt 0) {
        Write-Host "Line $($i+1): Negative open braces ($open)"
    }
}
Write-Host "Final open count: $open"