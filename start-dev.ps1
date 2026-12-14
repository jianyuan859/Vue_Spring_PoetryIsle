# ============================================================
#  ∞ + 诗行 · 一键启动开发环境
#  依次拉起：MySQL(3307) -> SpringBoot(8080) -> Vue 前端(5173)
#  直接双击同目录的 start-dev.cmd 即可
# ============================================================

$ErrorActionPreference = "Continue"
$root   = Split-Path -Parent $MyInvocation.MyCommand.Path
$logs   = "D:\Web\poetrydev"
$mysql  = "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysqld.exe"
$mydata = "D:\Web\poetrydev\mysql-data"
$java   = "C:\Program Files\Java\jdk-17\bin\java.exe"
$jar    = Join-Path $root "server\target\poetry-isle-server.jar"
$web    = Join-Path $root "web"
# 锁定本机自装的 Node，不要用其他环境 PATH 里的 node（进程可能被回收）
$nodeDir = "D:\higer.node.js\nodejs\nodejs"

if (-not (Test-Path -LiteralPath $logs)) { New-Item -ItemType Directory -Path $logs | Out-Null }

function Test-Listening($port) {
    $conn = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
    return ($conn | Measure-Object).Count -gt 0
}

function Wait-Port($port, $seconds, $label) {
    for ($i = 0; $i -lt $seconds; $i++) {
        if (Test-Listening $port) {
            Write-Host "[OK] $label 已就绪（端口 $port）" -ForegroundColor Green
            return $true
        }
        Start-Sleep -Seconds 1
    }
    Write-Host "[!!] $label 未能在 $seconds 秒内就绪，请查看日志：$logs" -ForegroundColor Yellow
    return $false
}

# ---------- 1. MySQL ----------
if (Test-Listening 3307) {
    Write-Host "[OK] MySQL 已在 3307 运行" -ForegroundColor Green
} else {
    Write-Host "[..] 启动开发用 MySQL（端口 3307）..."
    if (-not (Test-Path -LiteralPath $mydata)) {
        Write-Host "[!!] 找不到数据目录 $mydata" -ForegroundColor Red
        Write-Host "    请先执行初始化：mysqld --no-defaults --initialize-insecure --datadir=$mydata"
    } else {
        Start-Process -FilePath $mysql -ArgumentList @(
            "--no-defaults",
            "--datadir=$mydata",
            "--port=3307",
            "--bind-address=127.0.0.1"
        ) -WindowStyle Hidden -RedirectStandardError "$logs\mysql-err.log"
        Wait-Port 3307 20 "MySQL" | Out-Null
    }
}

# ---------- 2. 后端 ----------
if (Test-Listening 8080) {
    Write-Host "[OK] 后端已在 8080 运行" -ForegroundColor Green
} else {
    Write-Host "[..] 启动 SpringBoot 后端（端口 8080）..."
    if (-not (Test-Path -LiteralPath $jar)) {
        Write-Host "[!!] 缺少 jar：$jar" -ForegroundColor Red
        Write-Host "    请先在 server 目录执行：mvn clean package -DskipTests"
    } else {
        Start-Process -FilePath $java -ArgumentList @("-jar", $jar) `
            -WorkingDirectory (Join-Path $root "server") -WindowStyle Hidden `
            -RedirectStandardOutput "$logs\server-out.log" -RedirectStandardError "$logs\server-err.log"
        Wait-Port 8080 30 "后端" | Out-Null
    }
}

# ---------- 3. 前端 ----------
if (Test-Listening 5173) {
    Write-Host "[OK] 前端已在 5173 运行" -ForegroundColor Green
} else {
    $npmCmd = $null
    if (Test-Path -LiteralPath (Join-Path $nodeDir "npm.cmd")) {
        $npmCmd = Get-Item -LiteralPath (Join-Path $nodeDir "npm.cmd")
    }
    if (-not $npmCmd) {
        $npmCmd = (Get-Command npm.cmd -ErrorAction SilentlyContinue)
    }
    if (-not $npmCmd) {
        $npmCmd = (Get-Command npm -ErrorAction SilentlyContinue)
    }
    if (-not $npmCmd) {
        Write-Host "[!!] 没找到 npm，请先安装 Node.js（建议 18+），或手动进 web 目录运行 npm run dev" -ForegroundColor Red
    } else {
        Write-Host "[..] 启动前端开发服务器（端口 5173）..."
        $npmPath = if ($npmCmd.PSObject.Properties['Source'] -and $npmCmd.Source) { $npmCmd.Source } else { $npmCmd.FullName }
        $npmDir = Split-Path -Parent $npmPath
        Start-Process -FilePath "powershell.exe" -ArgumentList @(
            "-NoExit",
            "-Command",
            "`$env:PATH='$npmDir;'+`$env:PATH; Set-Location -LiteralPath '$web'; Write-Host 'Vue dev server（关掉本窗口=停止前端）' -ForegroundColor Cyan; npm run dev"
        ) -WindowStyle Normal
        Wait-Port 5173 25 "前端" | Out-Null
    }
}

Write-Host ""
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host " 前端  http://127.0.0.1:5173" -ForegroundColor White
Write-Host " 接口  http://127.0.0.1:8080/api" -ForegroundColor White
Write-Host " 账号  hualluo / paoli / he / aruan / wanxing  密码 123456" -ForegroundColor White
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host ""

# 自动打开浏览器（前端就绪才开）
if (Test-Listening 5173) {
    Start-Process "http://localhost:5173"
    Write-Host "已自动打开浏览器；若没弹出，手动访问 http://localhost:5173" -ForegroundColor Green
}

Write-Host "按任意键关闭本窗口（不会关闭已启动的服务）..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
