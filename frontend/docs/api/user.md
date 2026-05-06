# 用户管理 API

## 分页查询

**`GET /api/users?page=1&pageSize=10&username=&status=`**

**响应：**
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "list": [ { "UserInfo对象" } ],
    "total": 100,
    "page": 1,
    "pageSize": 10
  }
}
```

## 新增用户

**`POST /api/users`**

**请求体：**
```json
{
  "username": "string (必填)",
  "nickname": "string (必填)",
  "email": "string (可选)",
  "password": "string (可选)",
  "status": 1,
  "roleIds": [1, 2]
}
```

## 更新用户

**`PUT /api/users/:id`**

请求体同新增，字段均为可选。

## 删除用户

**`DELETE /api/users/:id`**

## 用户信息类型

| 字段 | 类型 | 说明 |
|------|------|------|
| id | number | 主键 |
| username | string | 用户名 |
| nickname | string | 昵称 |
| email | string | 邮箱 |
| avatar | string | 头像 URL |
| status | 0/1 | 0=禁用, 1=启用 |
| roleIds | number[] | 角色 ID 列表 |
| createTime | string | 创建时间 |
