# DDD Core Concepts - Notes Ngắn Gọn

## 🎯 DDD là gì?

**Domain-Driven Design** = Thiết kế hướng nghiệp vụ

- Tập trung vào **business logic** (logic nghiệp vụ)
- Code phản ánh **ngôn ngữ nghiệp vụ** (Ubiquitous Language)
- Tách biệt **technical concerns** khỏi **business logic**

## 📦 Các khái niệm cốt lõi

### 1. Entity (Thực thể)

```typescript
// ✅ Có ID duy nhất
// ✅ Có lifecycle riêng
// ✅ Chứa business logic

class Todo {
  id: string; // Identity
  title: string;

  complete() {
    // Business logic
    this.isCompleted = true;
  }
}
```

**Đặc điểm:**

- Có **identity** (id) duy nhất
- 2 entity có cùng data nhưng khác id → khác nhau
- Có **lifecycle**: tạo → cập nhật → xóa

### 2. Value Object (Đối tượng giá trị)

```typescript
// ✅ Không có ID
// ✅ Immutable (không thay đổi)
// ✅ So sánh bằng giá trị

class Email {
  constructor(private value: string) {
    if (!this.isValid(value)) {
      throw new Error('Invalid email');
    }
  }

  getValue(): string {
    return this.value;
  }
}
```

**Đặc điểm:**

- **Không có identity**
- 2 value object có cùng giá trị → giống nhau
- **Immutable**: muốn đổi → tạo mới

### 3. Aggregate (Tập hợp)

```typescript
// Todo là Aggregate Root
class Todo {
  private items: TodoItem[] = [];

  addItem(item: TodoItem) {
    // Kiểm soát toàn bộ items
    this.items.push(item);
  }
}
```

**Đặc điểm:**

- Nhóm các entity/value object liên quan
- Có **Aggregate Root** (entity chính)
- Bên ngoài chỉ truy cập qua Root

### 4. Repository (Kho lưu trữ)

```typescript
// Interface trong Domain
interface TodoRepository {
  save(todo: Todo): Promise<void>;
  findById(id: string): Promise<Todo>;
}

// Implementation trong Infrastructure
class TodoRepositoryImpl implements TodoRepository {
  // Chi tiết kỹ thuật (MikroORM, TypeORM...)
}
```

**Đặc điểm:**

- **Interface** ở Domain layer
- **Implementation** ở Infrastructure layer
- Che giấu chi tiết database

### 5. Domain Service

```typescript
class TodoAssignmentService {
  assignToUser(todo: Todo, user: User) {
    // Logic phức tạp liên quan nhiều entity
    if (!user.canTakeTodo()) {
      throw new Error('User busy');
    }
    todo.assignTo(user.id);
  }
}
```

**Khi nào dùng:**

- Logic không thuộc về 1 entity cụ thể
- Logic liên quan nhiều entity
- Logic nghiệp vụ phức tạp

### 6. Use Case (Application Service)

```typescript
class CreateTodoUseCase {
  constructor(private todoRepo: TodoRepository) {}

  async execute(dto: CreateTodoDto): Promise<Todo> {
    // 1. Validate
    // 2. Tạo entity
    const todo = new Todo(dto.title);
    // 3. Save
    await this.todoRepo.save(todo);
    return todo;
  }
}
```

**Đặc điểm:**

- Điều phối domain logic
- Không chứa business logic
- 1 use case = 1 tính năng cụ thể

## 🏗️ Layers trong DDD

```
┌─────────────────────────────────┐
│   Presentation (Controllers)    │ ← HTTP/GraphQL
├─────────────────────────────────┤
│   Application (Use Cases)       │ ← Điều phối
├─────────────────────────────────┤
│   Domain (Entities, Services)   │ ← Business Logic
├─────────────────────────────────┤
│   Infrastructure (DB, APIs)     │ ← Technical Details
└─────────────────────────────────┘
```

### Dependency Rule (Quy tắc phụ thuộc)

```
Infrastructure → Domain ✅
Application → Domain ✅
Domain → Infrastructure ❌ (KHÔNG BAO GIỜ)
```

## 🎓 Nguyên tắc quan trọng

1. **Domain là trung tâm** - Mọi thứ xoay quanh business logic
2. **Tách biệt concerns** - Technical ≠ Business
3. **Ubiquitous Language** - Code dùng ngôn ngữ nghiệp vụ
4. **Dependency Inversion** - Domain không phụ thuộc Infrastructure

## 📝 So sánh nhanh

| Khái niệm    | Có ID? | Mutable? | Ví dụ                 |
| ------------ | ------ | -------- | --------------------- |
| Entity       | ✅     | ✅       | User, Todo, Order     |
| Value Object | ❌     | ❌       | Email, Money, Address |
| Aggregate    | ✅     | ✅       | Order + OrderItems    |

## 🔑 Key Takeaways

- **Entity** = Có ID + Có lifecycle
- **Value Object** = Không ID + Immutable
- **Repository** = Interface trong Domain, Impl trong Infrastructure
- **Use Case** = Điều phối, không chứa business logic
- **Domain Service** = Business logic không thuộc 1 entity
