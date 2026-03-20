# Используем официальный Node.js образ
FROM node:20-alpine AS builder

WORKDIR /app

# Копируем package.json и package-lock.json
COPY package*.json ./
RUN npm install

# Копируем исходный код
COPY . .

# Сборка TypeScript
RUN npm run build

# --- Второй этап: production образ ---
FROM node:20-alpine

WORKDIR /app

# Копируем собранные файлы и node_modules из builder
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./

# Указываем, что приложение будет слушать порт 5000
EXPOSE 5000

# Команда по умолчанию (может быть переопределена в docker-compose)
CMD ["node", "dist/server.js"]