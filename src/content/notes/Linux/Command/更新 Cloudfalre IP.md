---
title: '更新 Cloudflare IP'
---

```shell
#!/bin/bash
echo "#Cloudflare" > /opt/1panel/apps/openresty/openresty/conf/conf.d/cloudflare_ip.conf;
for i in `curl https://www.cloudflare.com/ips-v4`; do
        echo "set_real_ip_from $i;" >> /opt/1panel/apps/openresty/openresty/conf/conf.d/cloudflare_ip.conf;
done
for i in `curl https://www.cloudflare.com/ips-v6`; do
        echo "set_real_ip_from $i;" >> /opt/1panel/apps/openresty/openresty/conf/conf.d/cloudflare_ip.conf;
done
echo "" >> /opt/1panel/apps/openresty/openresty/conf/conf.d/cloudflare_ip.conf;
echo "# use any of the following two" >> /opt/1panel/apps/openresty/openresty/conf/conf.d/cloudflare_ip.conf;
echo "real_ip_header CF-Connecting-IP;" >> /opt/1panel/apps/openresty/openresty/conf/conf.d/cloudflare_ip.conf;
echo "#real_ip_header X-Forwarded-For;" >> /opt/1panel/apps/openresty/openresty/conf/conf.d/cloudflare_ip.conf;
```
