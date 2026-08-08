# Imagen ligera de nginx solo para servir archivos estáticos (HTML/CSS/JS).
# Sirve el JS ya COMPILADO (carpeta /js). El código fuente TypeScript
# vive en /src y no se copia a la imagen (ver .dockerignore) — si
# modificas /src, corre "npm run build" ANTES de "docker build".
FROM nginx:alpine

# Copiamos el proyecto (ya compilado) al directorio público de nginx
COPY . /usr/share/nginx/html

EXPOSE 80
