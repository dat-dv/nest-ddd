# Questions & Pending Topics

## Chưa hiểu rõ

### 1. Dependency Injection

- `@Inject()` hoạt động như thế nào?
- NestJS DI Container là gì?
- Tại sao interface → implementation tự động?

**Sẽ hiểu:** Khi implement TodoModule (Phase 5)

### 2. Interface vs ORM Repository

- TypeORM/MikroORM có repository sẵn
- Tại sao phải tạo interface riêng?
- Lợi ích thực tế là gì?

**Sẽ hiểu:** Khi implement TodoRepository (Phase 2.3)

### 3. Async/Promise

- Tại sao repository methods return Promise?
- Khi nào dùng async/await?

**Sẽ hiểu:** Khi code use cases (Phase 3)

## Đã hiểu

### ✅ Entity Pattern

- Entity có ID duy nhất
- Chứa business logic
- MikroORM decorators

### ✅ Module-First Architecture

- Code theo module (todo, user...)
- Mỗi module có đầy đủ layers
- Dễ scale và maintain

### ✅ Repository Pattern (concept)

- Interface trong domain
- Implementation trong infrastructure
- Tách biệt business logic và technical details

## Notes

- Tài liệu cần ngắn gọn hơn ✅
- Focus vào key points
- Chi tiết sẽ hiểu khi code thực tế
