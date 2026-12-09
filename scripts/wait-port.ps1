$deadline = (Get-Date).AddSeconds(40)
while ((Get-Date) -lt $deadline) {
  $conn = Get-NetTCPConnection -LocalPort 5173 -State Listen -ErrorAction SilentlyContinue
  if ($conn) {
    Write-Output 'ready'
    exit 0
  }
  Start-Sleep -Milliseconds 500
}
Write-Output 'timeout'
exit 1