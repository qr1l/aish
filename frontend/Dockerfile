# Этап сборки
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# Этап раздачи статики через nginx
FROM nginx:alpine

# Копируем собранные файлы в папку nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Копируем кастомный конфиг nginx (если нужно)
# COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]