FROM nginx:alpine

# Copiamos el sitio estático al directorio público de Nginx
COPY . /usr/share/nginx/html

# Config mínima: permite recargar rutas y sirve archivos tal cual
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
