#!/bin/sh
NGINX_CONF=/etc/nginx/conf.d/default.conf

if [ -z "$YELB_APPSERVER_ENDPOINT" ]; then YELB_APPSERVER_ENDPOINT="http://yelb-appserver:4567"; fi

if [ "$SEARCH_DOMAIN" ]; then echo "search ${SEARCH_DOMAIN}" >> /etc/resolv.conf; fi

# Add reverse proxy for /api
if ! grep -q "location /api" "$NGINX_CONF"; then
cat > /proxycfg.txt << EOF
    location /api {
        proxy_pass ${YELB_APPSERVER_ENDPOINT}/api;
        proxy_http_version 1.1;
    }
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/javascript;
EOF
    sed -i '/server_name  localhost;/r /proxycfg.txt' $NGINX_CONF
fi

nginx -g "daemon off;"
