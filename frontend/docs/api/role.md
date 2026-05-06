# 角色管理 API

## 分页查询

**`GET /api/roles?page=1&pageSize=10&name=`**

## 新增角色

**`POST /api/roles`**

```json
{
  "name": "string (必填)",
  "code": "string (必填, 如 admin)",
  "description": "string",
  "status": 1,
  "menuIds": [1, 2, 3]
}
```

## 更新角色

**`PUT /api/roles/:id`**

## 删除角色

**`DELETE /api/roles/:id`**

## 角色信息类型

| 字段 | 类型 | 说明 |
|------|------|------|
| id | number | 主键 |
| name | string | 角色名称 |
| code | string | 角色编码 |
| description | string | 描述 |
| status | 0/1 | 状态 |
| menuIds | number[] | 关联菜单 |
| createTime | string | 创建时间 |
