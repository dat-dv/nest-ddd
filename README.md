# NestJS DDD Todo App

Dự án học tập về **Domain-Driven Design (DDD)** với NestJS và MikroORM.

## 📚 Mục tiêu học tập

- Hiểu và áp dụng DDD pattern trong NestJS
- Sử dụng MikroORM cho persistence layer
- Xây dựng ứng dụng Todo với kiến trúc clean và maintainable

## 🏗️ Kiến trúc DDD

```
src/
├── modules/
│   └── todo/
│       ├── domain/           # Domain Layer - Business Logic
│       │   ├── entities/     # Domain Entities
│       │   ├── value-objects/# Value Objects
│       │   └── events/       # Domain Events
│       ├── application/      # Application Layer - Use Cases
│       │   ├── use-cases/    # Business Use Cases
│       │   └── dtos/         # Data Transfer Objects
│       ├── infrastructure/   # Infrastructure Layer - Technical Details
│       │   ├── persistence/  # Database Schemas
│       │   └── repositories/ # Repository Implementations
│       └── presentation/     # Presentation Layer - API
│           └── controllers/  # HTTP Controllers
```

## 📝 Các Layer trong DDD

### 1. **Domain Layer** (Lõi nghiệp vụ)

- **Entities**: Đối tượng có identity duy nhất
- **Value Objects**: Đối tượng không có identity, chỉ có giá trị
- **Domain Events**: Sự kiện nghiệp vụ
- **Domain Services**: Logic nghiệp vụ phức tạp

### 2. **Application Layer** (Điều phối)

- **Use Cases**: Các tình huống sử dụng cụ thể
- **DTOs**: Truyền dữ liệu giữa các layer
- **Application Services**: Điều phối domain logic

### 3. **Infrastructure Layer** (Kỹ thuật)

- **Repositories**: Truy xuất dữ liệu
- **Persistence**: Cấu hình database
- **External Services**: API bên ngoài

### 4. **Presentation Layer** (Giao tiếp)

- **Controllers**: REST API endpoints
- **GraphQL Resolvers**: GraphQL API (nếu có)

## 🚀 Tech Stack

- **Framework**: NestJS 11.x
- **ORM**: MikroORM 6.x
- **Database**: SQLite (development)
- **Language**: TypeScript
- **Validation**: class-validator

## 📖 Learning Path

**📋 [Xem Commit Tree đầy đủ](./docs/COMMIT_TREE.md)** - Roadmap chi tiết với ~25 steps

### Current Progress: Phase 0 ✅

1. ✅ `chore: initial NestJS project setup with MikroORM`
2. ✅ `docs: add comprehensive README with DDD architecture explanation`
3. ✅ `docs: add DDD core concepts notes`
4. ✅ `docs: add commit tree roadmap for DDD learning journey`

**Next Step:** Phase 1.1 - Create Todo Entity

## 📚 Learning Resources

- **[DDD Concepts](./docs/notes/01-ddd-concepts.md)** - Core concepts ngắn gọn
- **[Commit Tree](./docs/COMMIT_TREE.md)** - Roadmap học tập chi tiết

## 🔧 Commands

```bash
# Development
npm run start:dev

# Build
npm run build

# Test
npm test
```

## 📚 Tài liệu tham khảo

- [NestJS Documentation](https://docs.nestjs.com/)
- [MikroORM Documentation](https://mikro-orm.io/)
- [Domain-Driven Design](https://martinfowler.com/tags/domain%20driven%20design.html)
