# 仪表盘 API

## 获取统计概览

**`GET /api/dashboard/stats`**

```json
{
  "code": 0,
  "data": {
    "totalUsers": 1286,
    "totalVideos": 3542,
    "todayUploads": 28,
    "activeUsers": 156,
    "cpuUsage": 42,
    "memoryUsage": 67,
    "diskUsage": 53,
    "uptime": "12d 08:32:15"
  }
}
```

## 折线图数据

**`GET /api/dashboard/chart/line`** → `[{ date: "05/01", value: 120 }, ...]`

## 柱状图数据

**`GET /api/dashboard/chart/bar`** → `[{ date: "周一", value: 120 }, ...]`

## 饼图数据

**`GET /api/dashboard/chart/pie`** → `[{ name: "科技", value: 1048 }, ...]`
