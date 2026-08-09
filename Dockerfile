FROM nginx:alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY site/root /usr/share/nginx/html
EXPOSE 7860
CMD ["nginx", "-g", "daemon off;"]
