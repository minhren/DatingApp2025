# 使用 https

## 1 安装证书 mkcert

## 2 在 client 目录里，mkdir ssl，在 ssl 目录执行 mkcert localhost,在此之前，要先执行 mkcert -install

## 3 ![alt text](/client/assets/images/mkcert.png)

## 4 修改配置文件

### 1 在 angular.json 文件，在 serve 节点下，加入以下：

```angular.json
"options": {
"ssl": true,
"sslCert": "./ssl/localhost.pem",
"sslKey": "./ssl/localhost-key.pem"
},
```

# 第四节

## 1. 密码的存在，采用 hash
