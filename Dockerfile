# Build
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
# Lock gerado em outra plataforma: deixa o npm resolver os binários nativos
# (rolldown/oxide musl) da arquitetura do container.
RUN rm -f package-lock.json && npm install
COPY . .
RUN npx vite build

# Servir
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html/o-melhor-ano
# Arquivos baixados do Drive vinham sem leitura para "outros" (o nginx dava 403).
RUN chmod -R a+rX /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
