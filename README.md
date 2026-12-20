# Todo（Vue）

最小可运行的 AiaoRX（`@aiao/rx` 0.0.30） + wa-sqlite Todo 示例，对应 [aiao-io/aiao](https://github.com/aiao-io/aiao) 的入门示例。

- 装饰器实体 `Todo`（一份声明同时生成表、类型与 Repository）
- wa-sqlite 浏览器内 SQLite（OPFS / IndexedDB 持久化，Worker 运行）
- `useFindAll` 响应式查询 + 过滤（all / active / completed）
- 增删改、批量勾选 / 清空已完成

## 本地运行

```bash
npm install
npm run dev
```

从旧版示例升级时，请先备份本地数据，再使用新版本打开数据库。数据库名称仍为 `todo`，已有待办事项由 AiaoRX 的本地迁移保留。升级后的数据库不支持旧版本打开，详见[迁移指南](https://github.com/aiao-io/aiao/blob/v0.0.30/website/docs/migration/package-rename.md)。

## StackBlitz

https://stackblitz.com/~/github/aiao-io/rxdb-todo-vue
