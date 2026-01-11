# 🌳 Commit Tree - Todo App DDD Journey

Roadmap chi tiết cho việc xây dựng Todo App với DDD pattern.

## ✅ Phase 0: Setup (DONE)

```
├─ 5120848 chore: initial NestJS project setup with MikroORM
├─ 995a1d1 docs: add comprehensive README with DDD architecture explanation
└─ 94746aa docs: add DDD core concepts notes
```

---

## 🎯 Phase 1: Domain Layer - Core Business Logic

### Step 1.1: Todo Entity

```
└─ feat(domain): create Todo entity with business logic
```

**Nội dung:**

- Tạo `Todo` entity với properties cơ bản
- Implement business methods: `complete()`, `uncomplete()`, `updateInfo()`
- Thêm validation rules trong domain
- **File:** `src/modules/todo/domain/entities/todo.entity.ts`

**Học được:**

- Entity là gì
- Business logic nằm ở đâu
- MikroORM decorators

---

### Step 1.2: Value Objects (Optional)

```
└─ feat(domain): add TodoStatus value object
```

**Nội dung:**

- Tạo `TodoStatus` value object
- Immutable pattern
- **File:** `src/modules/todo/domain/value-objects/todo-status.vo.ts`

**Học được:**

- Value Object vs Entity
- Immutability
- Type safety

---

### Step 1.3: Domain Events

```
└─ feat(domain): add domain events for Todo
```

**Nội dung:**

- `TodoCreatedEvent`
- `TodoCompletedEvent`
- Event emitter setup
- **Files:** `src/modules/todo/domain/events/*.event.ts`

**Học được:**

- Domain Events pattern
- Event-driven architecture
- Decoupling

---

## 🏗️ Phase 2: Infrastructure Layer - Technical Implementation

### Step 2.1: MikroORM Configuration

```
└─ feat(infra): setup MikroORM configuration
```

**Nội dung:**

- Tạo `mikro-orm.config.ts`
- Database connection (SQLite)
- Entity discovery
- **Files:** `src/config/mikro-orm.config.ts`

**Học được:**

- ORM configuration
- Database setup
- Migration strategy

---

### Step 2.2: Repository Interface

```
└─ feat(domain): define TodoRepository interface
```

**Nội dung:**

- Interface trong Domain layer
- CRUD methods signature
- **File:** `src/modules/todo/domain/repositories/todo.repository.interface.ts`

**Học được:**

- Repository pattern
- Dependency Inversion Principle
- Interface segregation

---

### Step 2.3: Repository Implementation

```
└─ feat(infra): implement TodoRepository with MikroORM
```

**Nội dung:**

- Implement interface với MikroORM
- EntityManager usage
- Error handling
- **File:** `src/modules/todo/infrastructure/repositories/todo.repository.ts`

**Học được:**

- Repository implementation
- ORM operations
- Infrastructure concerns

---

### Step 2.4: Database Migration

```
└─ feat(infra): add initial database migration
```

**Nội dung:**

- Generate migration
- Run migration
- **Files:** `migrations/*.ts`

**Học được:**

- Database migrations
- Schema versioning

---

## 📋 Phase 3: Application Layer - Use Cases

### Step 3.1: DTOs

```
└─ feat(app): create DTOs for Todo operations
```

**Nội dung:**

- `CreateTodoDto`
- `UpdateTodoDto`
- `TodoResponseDto`
- Validation decorators
- **Files:** `src/modules/todo/application/dtos/*.dto.ts`

**Học được:**

- DTO pattern
- class-validator
- Input validation

---

### Step 3.2: Create Todo Use Case

```
└─ feat(app): implement CreateTodo use case
```

**Nội dung:**

- Use case class
- Dependency injection
- Transaction handling
- **File:** `src/modules/todo/application/use-cases/create-todo.use-case.ts`

**Học được:**

- Use Case pattern
- Application service
- Orchestration logic

---

### Step 3.3: Get Todos Use Case

```
└─ feat(app): implement GetTodos use case
```

**Nội dung:**

- List todos với pagination
- Filtering, sorting
- **File:** `src/modules/todo/application/use-cases/get-todos.use-case.ts`

**Học được:**

- Query operations
- Pagination
- Filtering strategies

---

### Step 3.4: Update Todo Use Case

```
└─ feat(app): implement UpdateTodo use case
```

**Nội dung:**

- Update todo information
- Validation
- **File:** `src/modules/todo/application/use-cases/update-todo.use-case.ts`

**Học được:**

- Update operations
- Partial updates

---

### Step 3.5: Complete/Uncomplete Todo Use Cases

```
└─ feat(app): implement CompleteTodo and UncompleteTodo use cases
```

**Nội dung:**

- Toggle completion status
- Business rule enforcement
- **Files:** `src/modules/todo/application/use-cases/{complete,uncomplete}-todo.use-case.ts`

**Học được:**

- State transitions
- Business rules in use cases

---

### Step 3.6: Delete Todo Use Case

```
└─ feat(app): implement DeleteTodo use case
```

**Nội dung:**

- Soft delete vs hard delete
- **File:** `src/modules/todo/application/use-cases/delete-todo.use-case.ts`

**Học được:**

- Delete strategies
- Data retention

---

## 🎨 Phase 4: Presentation Layer - API

### Step 4.1: Todo Controller

```
└─ feat(api): create TodoController with CRUD endpoints
```

**Nội dung:**

- REST endpoints
- HTTP methods mapping
- DTO validation
- **File:** `src/modules/todo/presentation/controllers/todo.controller.ts`

**Học được:**

- REST API design
- NestJS controllers
- HTTP status codes

---

### Step 4.2: Exception Filters

```
└─ feat(api): add global exception filters
```

**Nội dung:**

- Domain exception → HTTP exception
- Error response formatting
- **File:** `src/common/filters/http-exception.filter.ts`

**Học được:**

- Exception handling
- Error responses
- HTTP best practices

---

### Step 4.3: Validation Pipe

```
└─ feat(api): configure global validation pipe
```

**Nội dung:**

- Auto-validation
- Transform options
- **File:** `src/main.ts`

**Học được:**

- NestJS pipes
- Validation automation

---

## 🔧 Phase 5: Module Integration

### Step 5.1: Todo Module

```
└─ feat(module): create TodoModule with all dependencies
```

**Nội dung:**

- Module definition
- Providers registration
- Dependency injection setup
- **File:** `src/modules/todo/todo.module.ts`

**Học được:**

- NestJS modules
- Dependency injection
- Module composition

---

### Step 5.2: App Module Integration

```
└─ feat(module): integrate TodoModule into AppModule
```

**Nội dung:**

- Import TodoModule
- MikroORM module setup
- **File:** `src/app.module.ts`

**Học được:**

- Module imports
- Application composition

---

## 🧪 Phase 6: Testing

### Step 6.1: Domain Tests

```
└─ test(domain): add unit tests for Todo entity
```

**Nội dung:**

- Entity business logic tests
- Edge cases
- **File:** `src/modules/todo/domain/entities/todo.entity.spec.ts`

**Học được:**

- Unit testing
- Domain testing
- Jest basics

---

### Step 6.2: Use Case Tests

```
└─ test(app): add unit tests for use cases
```

**Nội dung:**

- Mock repositories
- Use case testing
- **Files:** `src/modules/todo/application/use-cases/*.spec.ts`

**Học được:**

- Mocking
- Use case testing
- Test isolation

---

### Step 6.3: E2E Tests

```
└─ test(e2e): add end-to-end tests for Todo API
```

**Nội dung:**

- API testing
- Integration tests
- **File:** `test/todo.e2e-spec.ts`

**Học được:**

- E2E testing
- API testing
- Test database

---

## 📚 Phase 7: Documentation & Polish

### Step 7.1: API Documentation

```
└─ docs: add Swagger/OpenAPI documentation
```

**Nội dung:**

- Swagger setup
- API decorators
- **Files:** `src/main.ts`, controllers

**Học được:**

- API documentation
- Swagger/OpenAPI

---

### Step 7.2: Architecture Documentation

```
└─ docs: add architecture decision records (ADR)
```

**Nội dung:**

- Why DDD?
- Why MikroORM?
- Design decisions
- **Files:** `docs/adr/*.md`

**Học được:**

- Documentation
- ADR pattern

---

### Step 7.3: Learning Summary

```
└─ docs: create learning summary and next steps
```

**Nội dung:**

- Key takeaways
- Advanced topics
- Further reading
- **File:** `docs/LEARNING_SUMMARY.md`

**Học được:**

- Reflection
- Next learning path

---

## 📊 Tổng quan Commits

```
Total: ~25 commits
├─ Setup: 3 commits ✅
├─ Domain: 3 commits
├─ Infrastructure: 4 commits
├─ Application: 6 commits
├─ Presentation: 3 commits
├─ Integration: 2 commits
├─ Testing: 3 commits
└─ Documentation: 3 commits
```

## 🎯 Learning Outcomes

Sau khi hoàn thành tất cả commits, bạn sẽ:

✅ Hiểu rõ DDD pattern và cách áp dụng  
✅ Biết cách tổ chức code theo layers  
✅ Sử dụng thành thạo MikroORM  
✅ Implement Repository pattern đúng cách  
✅ Viết Use Cases clean và maintainable  
✅ Tạo REST API với NestJS  
✅ Viết tests cho từng layer  
✅ Document code và architecture

## 🚀 Cách sử dụng Commit Tree này

1. **Đọc trước** mỗi step để hiểu mục tiêu
2. **Code** theo hướng dẫn
3. **Commit** với message đã định sẵn
4. **Review** code và notes
5. **Next step** khi đã hiểu rõ

---

**Current Progress:** Phase 0 ✅ (3/3 commits)  
**Next Step:** Phase 1.1 - Create Todo Entity
