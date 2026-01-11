# Phase 1.1: Todo Entity - Learning Notes

## ✅ Đã làm gì?

Tạo `Todo` entity - trung tâm của Domain Layer.

**File:** `src/modules/todo/domain/entities/todo.entity.ts`

---

## 🎓 Học được gì?

### 1. **Entity Pattern**

```typescript
@Entity({ tableName: 'todos' })
export class Todo {
  @PrimaryKey({ type: 'uuid' })
  id: string = v4();  // ← Identity duy nhất

  // Properties...

  // Business logic methods
  complete() { ... }
  uncomplete() { ... }
}
```

**Key points:**

- ✅ Entity có **ID duy nhất**
- ✅ Chứa **business logic** (methods)
- ✅ Có **lifecycle** (tạo, update, xóa)

---

### 2. **Business Logic trong Domain**

```typescript
// ✅ ĐÚNG - Logic trong entity
complete(): void {
  if (this.isCompleted) {
    throw new Error('Todo đã được hoàn thành rồi');
  }
  this.isCompleted = true;
}

// ❌ SAI - Logic ở ngoài
todo.isCompleted = true; // Không có validation
```

**Tại sao?**

- Domain rules được enforce
- Không thể vi phạm business logic
- Code dễ maintain

---

### 3. **MikroORM Decorators**

| Decorator        | Mục đích                          | Ví dụ                                       |
| ---------------- | --------------------------------- | ------------------------------------------- |
| `@Entity()`      | Đánh dấu class là database entity | `@Entity({ tableName: 'todos' })`           |
| `@PrimaryKey()`  | Khóa chính                        | `@PrimaryKey({ type: 'uuid' })`             |
| `@Property()`    | Column trong database             | `@Property()`                               |
| `nullable: true` | Cho phép null                     | `@Property({ nullable: true })`             |
| `onUpdate`       | Auto-update                       | `@Property({ onUpdate: () => new Date() })` |

---

### 4. **Domain Validation**

```typescript
updateInfo(title: string, description?: string): void {
  // Validation trong domain
  if (!title || title.trim().length === 0) {
    throw new Error('Title không được để trống');
  }

  this.title = title;
  this.description = description;
}
```

**Domain rules:**

- Title không được rỗng
- Không thể complete todo đã completed
- Không thể uncomplete todo chưa completed

---

## 🏗️ Architecture Decision

### Module-First vs Layer-First

**Chọn: Module-First** ✅

```
src/modules/todo/  ← Mọi thứ về Todo ở đây
├── domain/
├── application/
├── infrastructure/
└── presentation/
```

**Lý do:**

- ✅ Cohesion cao - code liên quan ở 1 chỗ
- ✅ Dễ scale - thêm module mới dễ dàng
- ✅ NestJS best practice
- ✅ Dễ tách microservice sau này

---

## 📝 Code Structure

```typescript
class Todo {
  // 1. Properties với decorators
  @PrimaryKey() id: string;
  @Property() title: string;

  // 2. Constructor
  constructor(title: string) { ... }

  // 3. Business logic methods
  complete(): void { ... }
  uncomplete(): void { ... }
  updateInfo(): void { ... }
}
```

---

## 🎯 Key Takeaways

1. **Entity = ID + Business Logic**
2. **Business rules trong domain methods**
3. **MikroORM decorators cho database mapping**
4. **Validation trong domain layer**
5. **Module-First organization**

---

## ⏭️ Next Step

**Phase 1.2:** Repository Interface (Domain Layer)

Tạo interface để truy xuất Todo từ database.

**File sẽ tạo:**

```
src/modules/todo/domain/repositories/todo.repository.interface.ts
```

**Commit message:**

```bash
git commit -m "feat(domain): create Todo entity with business logic"
```
