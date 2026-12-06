# Live smoke: two Postgres projects against compose jord-server (Postgres-only product).
# Prereq: docker compose -f cloud/jord/docker-compose.yml up -d  (+ healthy /health/ready)
# From repo root:  pwsh cloud/jord/scripts/smoke-postgres-projects.ps1

$ErrorActionPreference = "Stop"
$Base = $env:JORD_SERVER_URL
if (-not $Base) { $Base = "http://127.0.0.1:8787" }
$Token = $env:JORD_SERVER_TOKEN
if (-not $Token) { $Token = "compose-dev-token-change-me" }
$Auth = @{ Authorization = "Bearer $Token"; "Content-Type" = "application/json" }

function PostJson([string]$Path, [hashtable]$Body) {
  $json = $Body | ConvertTo-Json -Compress
  return Invoke-RestMethod -Method Post -Uri "$Base$Path" -Headers $Auth -Body $json
}

Write-Host "ready:" (Invoke-RestMethod -Uri "$Base/health/ready")
try {
  PostJson "/admin/projects/test" @{ engine = "libsql-file"; target = "./x.db" } | Out-Null
  throw "expected libsql reject"
} catch {
  if ($_.Exception.Response.StatusCode.value__ -ne 400) { throw }
  Write-Host "libsql create/test rejected (ok)"
}

$alphaBody = @{
  slug = "alpha"
  engine = "postgres"
  target = "postgres://postgres:5432/project_alpha"
  db_user = "jord_owner"
  password = "jord_owner_dev"
  tls_mode = "disable"
  notes = "smoke alpha"
}
$betaBody = @{
  slug = "beta"
  engine = "postgres"
  target = "postgres://postgres:5432/project_beta"
  db_user = "jord_owner"
  password = "jord_owner_dev"
  tls_mode = "disable"
  notes = "smoke beta"
}

PostJson "/admin/projects/test" @{
  engine = "postgres"
  target = $alphaBody.target
  db_user = $alphaBody.db_user
  password = $alphaBody.password
  tls_mode = $alphaBody.tls_mode
} | Out-Null
Write-Host "connect alpha ok"

$existing = Invoke-RestMethod -Uri "$Base/admin/projects" -Headers $Auth
foreach ($p in @($existing.projects)) {
  if ($p.slug -in @("alpha", "beta") -and $p.status -eq "active") {
    Invoke-RestMethod -Method Delete -Uri "$Base/admin/projects/$($p.id)" -Headers $Auth | Out-Null
    Write-Host "archived previous $($p.slug)"
  }
}

$a = PostJson "/admin/projects" $alphaBody
$b = PostJson "/admin/projects" $betaBody
Write-Host "created alpha=$($a.project.id) beta=$($b.project.id)"

$schemaA = Invoke-RestMethod -Uri "$Base/schema/schemas" -Headers (@{ Authorization = "Bearer $Token"; "X-Jord-Project" = "alpha" })
$schemaB = Invoke-RestMethod -Uri "$Base/schema/schemas" -Headers (@{ Authorization = "Bearer $Token"; "X-Jord-Project" = "beta" })
Write-Host "schemas alpha=$($schemaA.schemas.Count) beta=$($schemaB.schemas.Count)"
Write-Host "SMOKE PASS"
