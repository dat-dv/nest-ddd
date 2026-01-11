# 🚀 Quick Start Guide

Hướng dẫn nhanh để bắt đầu học DDD với project này.

## 📖 Cách sử dụng project này

### 1. Đọc Documentation

```bash
# Đọc theo thứ tự:
1. README.md              # Tổng quan project
2. docs/notes/01-ddd-concepts.md   # Hiểu DDD concepts
3. docs/COMMIT_TREE.md    # Xem roadmap học tập
```

### 2. Follow Commit Tree

Mỗi commit = 1 bài học. Làm theo thứ tự:

```
Phase 0: Setup ✅ (DONE)
  ├─ Setup project
  ├─ Add documentation
  └─ Create roadmap

Phase 1: Domain Layer (NEXT)
  └─ Start here: Create Todo Entity
```

### 3. Workflow cho mỗi Step

```bash
# 1. Đọc step trong COMMIT_TREE.md
# 2. Hiểu mục tiêu và "Học được" gì
# 3. Code theo hướng dẫn (hoặc tự code)
# 4. Test code
# 5. Commit với message đã định sẵn
# 6. Review và ghi notes
```

## 🎯 Next Step: Phase 1.1 - Todo Entity

### Mục tiêu:

Tạo Todo entity với business logic

### Files cần tạo:

```
src/modules/todo/domain/entities/todo.entity.ts
```

### Nội dung:

- [ ] Tạo class `Todo` với MikroORM decorators
- [ ] Properties: id, title, description, isCompleted, createdAt, updatedAt
- [ ] Methods: `complete()`, `uncomplete()`, `updateInfo()`
- [ ] Business validation trong methods

### Commit message:

```bash
git commit -m "feat(domain): create Todo entity with business logic"
```

### Học được:

- ✅ Entity pattern
- ✅ Business logic trong domain
- ✅ MikroORM decorators
- ✅ Domain validation

## 💡 Tips

### Khi gặp khó khăn:

1. Đọc lại `docs/notes/01-ddd-concepts.md`
2. Xem code examples trong notes
3. Google: "NestJS DDD [topic]"
4. Hỏi AI assistant

### Best Practices:

- **Commit thường xuyên** - Mỗi step là 1 commit
- **Viết notes** - Ghi lại những gì học được
- **Test code** - Chạy thử trước khi commit
- **Review** - Xem lại code sau mỗi phase

## 📝 Tracking Progress

Cập nhật file này sau mỗi phase:

### Phase 0: Setup ✅

- [x] Initial setup
- [x] Documentation
- [x] Roadmap

### Phase 1: Domain Layer

- [ ] Todo Entity
- [ ] Value Objects
- [ ] Domain Events

### Phase 2: Infrastructure Layer

- [ ] MikroORM Config
- [ ] Repository Interface
- [ ] Repository Implementation
- [ ] Migrations

### Phase 3: Application Layer

- [ ] DTOs
- [ ] Create Todo Use Case
- [ ] Get Todos Use Case
- [ ] Update Todo Use Case
- [ ] Complete/Uncomplete Use Cases
- [ ] Delete Todo Use Case

### Phase 4: Presentation Layer

- [ ] Todo Controller
- [ ] Exception Filters
- [ ] Validation Pipe

### Phase 5: Integration

- [ ] Todo Module
- [ ] App Module Integration

### Phase 6: Testing

- [ ] Domain Tests
- [ ] Use Case Tests
- [ ] E2E Tests

### Phase 7: Documentation

- [ ] API Documentation
- [ ] Architecture Decisions
- [ ] Learning Summary

## 🎓 Learning Goals

Sau khi hoàn thành project, bạn sẽ:

- ✅ Hiểu rõ DDD pattern
- ✅ Biết cách tổ chức code theo layers
- ✅ Sử dụng MikroORM thành thạo
- ✅ Implement Repository pattern
- ✅ Viết Use Cases clean
- ✅ Tạo REST API với NestJS
- ✅ Viết tests đầy đủ
- ✅ Document architecture

## 🚀 Ready?

Bắt đầu với **Phase 1.1: Create Todo Entity**!

```bash
# Tạo folder structure
mkdir -p src/modules/todo/domain/entities

# Bắt đầu code!
```
