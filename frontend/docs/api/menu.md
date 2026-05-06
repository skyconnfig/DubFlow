# 菜单管理 API

## 获取菜单树

**`GET /api/menus/tree`**

返回树形结构：
```json
{
  "code": 0,
  "data": [
    {
      "id": 1,
      "parentId": 0,
      "name": "权限管理",
      "path": "/auth",
      "icon": "ShieldOutline",
      "type": "dir",
      "permission": "",
      "sort": 1,
      "children": [
        {
          "id": 2,
          "parentId": 1,
          "name": "用户管理",
          "path": "/user",
          "icon": "PeopleOutline",
          "type": "menu",
          "permission": "",
          "sort": 1,
          "children": []
        }
      ]
    }
  ]
}
```

## 新增菜单

**`POST /api/menus`** — 请求体见 MenuInfo 类型。

## 更新菜单

**`PUT /api/menus/:id`**

## 删除菜单

**`DELETE /api/menus/:id`**

## 菜单类型

| 类型 | 说明 |
|------|------|
| dir | 目录（有子菜单的父级） |
| menu | 菜单（可点击的页面） |
| button | 按钮（权限标识） |
