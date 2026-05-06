# 认证模块 API

## POST /api/auth/login

登录接口。

**请求体：**
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**响应：**
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "token": "string",
    "user": {
      "id": 1,
      "username": "admin",
      "nickname": "管理员",
      "email": "admin@example.com",
      "avatar": "",
      "status": 1,
      "roleIds": [1],
      "createTime": "2026-01-01 00:00:00"
    }
  }
}
```

## POST /api/auth/logout

退出登录。需携带 Token。

## GET /api/auth/userinfo

获取当前登录用户信息。需携带 Token。

**响应：**
```json
{
  "code": 0,
  "message": "success",
  "data": { "UserInfo对象" }
}
```
