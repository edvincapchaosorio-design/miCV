FROM nginx:alpine

LABEL maintainer="edvincapchaosorio@gmail.com"
LABEL description="CV Profesional — Edvin Capcha Osorio · Ingeniería en Sistemas"
LABEL version="1.0"

RUN rm -rf /usr/share/nginx/html/*

COPY index.html  /usr/share/nginx/html/index.html
COPY style.css   /usr/share/nginx/html/style.css
COPY script.js   /usr/share/nginx/html/script.js
COPY logo.webp   /usr/share/nginx/html/logo.webp

RUN printf 'server {\n\
    listen 80;\n\
    server_name localhost;\n\
    root /usr/share/nginx/html;\n\
    index index.html;\n\
    charset utf-8;\n\
\n\
    location / {\n\
        try_files $uri $uri/ /index.html;\n\
    }\n\
\n\
    gzip on;\n\
    gzip_types text/html text/css application/javascript;\n\
    gzip_min_length 256;\n\
\n\
    add_header X-Frame-Options "SAMEORIGIN";\n\
    add_header X-Content-Type-Options "nosniff";\n\
    add_header X-XSS-Protection "1; mode=block";\n\
\n\
    location ~* \.(css|js|webp|png|jpg|ico)$ {\n\
        expires 7d;\n\
        add_header Cache-Control "public, immutable";\n\
    }\n\
}\n' > /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]