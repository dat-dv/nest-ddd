# Phase 1.2: Repository Interface

## Đã làm

- Tạo `ITodoRepository` interface trong domain layer
- Define methods: save, findById, findAll, findByStatus, delete, count

## Core Concepts

### Repository Pattern

```
Domain Layer → Interface (ITodoRepository)
Infrastructure Layer → Implementation (TodoRepository)
```

### Dependency Inversion

- Domain định nghĩa interface
- Infrastructure implement interface
- Domain KHÔNG phụ thuộc Infrastructure

### Tại sao cần Interface?

1. Domain không phụ thuộc ORM cụ thể
2. Dễ đổi database (chỉ đổi implementation)
3. Dễ test (mock interface)

## Dependency Injection (Chưa hiểu rõ - sẽ thấy khi code)

```typescript
// Module đăng ký
@Module({
  providers: [
    { provide: 'ITodoRepository', useClass: TodoRepository }
  ]
})

// Use Case nhận
constructor(
  @Inject('ITodoRepository')
  private repo: ITodoRepository  // NestJS tự inject
) {}
```

**Note:** Sẽ hiểu rõ hơn khi implement ở phase sau.

## Interface Methods

| Method       | Input   | Output     | Mục đích        |
| ------------ | ------- | ---------- | --------------- |
| save         | Todo    | void       | Lưu/update      |
| findById     | id      | Todo\|null | Tìm theo ID     |
| findAll      | -       | Todo[]     | Lấy tất cả      |
| findByStatus | boolean | Todo[]     | Lọc theo status |
| delete       | id      | void       | Xóa             |
| count        | -       | number     | Đếm             |

## Next

Phase 2.1: MikroORM Config
