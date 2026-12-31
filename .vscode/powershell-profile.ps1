# --- Abbreviation Expansion (PSReadLine) ---
$abbrs = @{
    ">add-src" = "git add test-d index.d.ts src/"
}

Set-PSReadLineKeyHandler -Key Spacebar -ScriptBlock {
    $line = $null
    $cursor = $null
    [Microsoft.PowerShell.PSConsoleReadLine]::GetBufferState([ref]$line, [ref]$cursor)

    $expanded = $false
    if ($cursor -gt 0) {
        $sub = $line.Substring(0, $cursor)
        if ($sub -match '(?<Word>\S+)$') {
            $word = $Matches['Word']
            if ($abbrs.ContainsKey($word)) {
                [Microsoft.PowerShell.PSConsoleReadLine]::Delete($cursor - $word.Length, $word.Length)
                [Microsoft.PowerShell.PSConsoleReadLine]::Insert($abbrs[$word])
                $expanded = $true
            }
        }
    }
    if (-not $expanded) {
        [Microsoft.PowerShell.PSConsoleReadLine]::Insert(' ')
    }
}.GetNewClosure()