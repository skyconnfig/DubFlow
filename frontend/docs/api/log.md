# 日志管理 API

## 操作日志

**`GET /api/logs/operation?page=1&pageSize=10&module=`**

响应字段：id, userId, username, action, module, ip, duration, createTime

## 登录日志

**`GET /api/logs/login?page=1&pageSize=10&username=`**

响应字段：id, username, ip, status("success"|"fail"), message, createTime
