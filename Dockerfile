# ============================================================
#  ∞ + 诗行 · Poetry Isle  单容器整站镜像
#  阶段一：构建前端（Vue3 + Vite）
#  阶段二：构建后端（Spring Boot），并把前端产物塞进 static
#  阶段三：仅保留 JRE + jar，默认 h2 演示档，无需外部数据库
# ============================================================

# ---------- 1. 前端 ----------
FROM node:20-alpine AS web
WORKDIR /app/web
COPY web/package.json web/package-lock.json ./
RUN npm ci
COPY web/ ./
RUN npm run build

# ---------- 2. 后端 ----------
FROM maven:3.9-eclipse-temurin-17 AS api
WORKDIR /app
COPY server/pom.xml ./
RUN mvn -B -q dependency:go-offline
COPY server/src ./src
COPY --from=web /app/web/dist ./src/main/resources/static
RUN mvn -B -q -DskipTests package

# ---------- 3. 运行 ----------
FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=api /app/target/poetry-isle-server.jar app.jar

# 演示档：内置 H2 内存库，启动时自动建表并灌入 5 用户 / 10 篇作品 / 3 条树洞
# 想接真实 MySQL：覆盖 SPRING_PROFILES_ACTIVE（去掉 h2）与 SPRING_DATASOURCE_* 环境变量
ENV SPRING_PROFILES_ACTIVE=h2 \
    PORT=8080

EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
