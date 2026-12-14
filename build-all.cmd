@echo off
setlocal enabledelayedexpansion
rem ============================================================
rem  ∞ + 诗行 · Poetry Isle  一键打包（Windows）
rem  web 打包 -> 拷进 server 的 static -> mvn 打出整站 jar
rem  产物：server\target\poetry-isle-server.jar
rem  打包完成后可直接双击 start-dev.cmd 里的独立运行方式，或用 Docker
rem ============================================================

cd /d "%~dp0"

rem ---- 定位 Node（优先本地自装，避免抓到运行时自带的临时 node）----
set "NODE_DIR="
if exist "D:\higer.node.js\nodejs\nodejs\npm.cmd" set "NODE_DIR=D:\higer.node.js\nodejs\nodejs"
if defined NODE_DIR set "PATH=!NODE_DIR!;%PATH%"
where npm >nul 2>nul
if errorlevel 1 (
  echo [X] 找不到 npm，请先安装 Node.js 18+ 或修改本脚本里的 NODE_DIR
  exit /b 1
)

rem ---- 定位 Maven ----
set "MVN=%~dp0tools\apache-maven-3.9.9\bin\mvn.cmd"
if not exist "%MVN%" set "MVN=mvn"
where mvn >nul 2>nul
if errorlevel 1 if not exist "%~dp0tools\apache-maven-3.9.9\bin\mvn.cmd" (
  echo [X] 找不到 Maven，请安装 Maven 3.9+ 或把免安装版放到 tools\apache-maven-3.9.9
  exit /b 1
)

rem ---- JDK ----
if not defined JAVA_HOME if exist "C:\Program Files\Java\jdk-17" set "JAVA_HOME=C:\Program Files\Java\jdk-17"
if not defined JAVA_HOME (
  echo [X] 找不到 JDK 17，请设置 JAVA_HOME
  exit /b 1
)

echo [1/3] 安装前端依赖...
pushd web
if not exist node_modules ( call npm install || (echo [X] npm install 失败 & popd & exit /b 1) )
echo [2/3] 构建前端...
call npm run build || (echo [X] 前端构建失败 & popd & exit /b 1)
popd

echo [3/3] 合并进后端并打包 jar...
if exist "server\src\main\resources\static" rmdir /s /q "server\src\main\resources\static"
mkdir "server\src\main\resources\static"
xcopy "web\dist\*" "server\src\main\resources\static\" /e /i /q /y >nul
pushd server
call "%MVN%" -B -DskipTests package || (echo [X] 后端打包失败 & popd & exit /b 1)
popd

echo.
echo [OK] 打包完成: server\target\poetry-isle-server.jar
echo      本地独立运行（内置 H2 演示库）:
echo        java -jar server\target\poetry-isle-server.jar --spring.profiles.active=h2
echo      然后浏览器打开 http://localhost:8080
endlocal
