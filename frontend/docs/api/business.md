# 业务模块 API

## 分页查询

**`GET /api/business?page=1&pageSize=10&title=&status=`**

## 新增

**`POST /api/business`**

```json
{
  "title": "string (必填)",
  "description": "string",
  "status": 1,
  "sort": 0
}
```

## 更新

**`PUT /api/business/:id`**

## 删除

**`DELETE /api/business/:id`**
