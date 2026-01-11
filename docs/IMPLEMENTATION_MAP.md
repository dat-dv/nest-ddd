mindmap
root((🚀 Start: NestJS DDD Project))
Phase 0: Setup & Structure
::icon(fa fa-cogs)
Init Project
Nest CLI new
Install MikroORM
Architecture Decision
Layer-First
**Module-First (Selected)**
Cohesion cao
Dễ scale
Docs Structure
Commit Tree
Learning Notes

    Phase 1: Domain Layer (Business Core)
      ::icon(fa fa-heart)
      1.1 Entity
        **Todo Entity**
          Id UUID
          Business Methods (complete, uncomplete)
          MikroORM Decorators
      1.2 Repository Interface
        **Decision: Interface vs Direct ORM??**
          Direct TypeORM (No DDD)
          **Interface (DDD Selected)**
            Decoupling
            Dễ test
            Dễ đổi DB
      1.3 Domain Events
        **Decision: Use or Skip?**
          Use (Complex apps)
          **Skip (Selected)**
            Giữ đơn giản cho lúc đầu
            Focus vào core DDD

    Phase 2: Infrastructure (Technical)
      ::icon(fa fa-database)
      2.1 Database Config
        **Decision: DB Type?**
          PostgreSQL (Prod)
          **SQLite (Selected for Dev)**
            Zero config
            Dễ reset
            Lưu ý: Migration path to PG
      2.2 Repository Implementation
        ITodoRepository Impl
        **Decision: EntityManager vs EntityRepository?**
          EntityRepository (Extends ORM class)
            Tiện, nhanh, nhưng Coupling cao
          **EntityManager (Selected)**
            DDD standard
            Implement Interface thuần
            Full control
      2.3 Migration (Next Step)
        Tạo bảng DB từ Entity

    Phase 3: Application (Use Cases)
      ::icon(fa fa-tasks)
      DTOs
      Use Cases (Features)
        CreateTodo
        GetTodos
        UpdateTodo
        ...

    Phase 4: Presentation (API)
      ::icon(fa fa-server)
      Controllers
      Exception Filters
      Validation Pipes

    Phase 5: Integration
      ::icon(fa fa-plug)
      Modules Wiring
      Dependency Injection Setup

```

## 🌳 Text Version (Dễ đọc)

**START: NestJS DDD Project**
│
├── **Phase 0: Setup** ✅
│   ├── Init Project (Nest CLI + MikroORM)
│   └── Architecture: **Module-First** (Selected)
│
├── **Phase 1: Domain Layer** ✅
│   ├── 1.1 Todo Entity
│   ├── 1.2 Repository Interface
│   │   └── Decision: **Interface** vs Direct ORM (Selected Interface for DDD)
│   └── 1.3 Domain Events
│       └── Decision: **Skip** (Selected for simplicity)
│
├── **Phase 2: Infrastructure** 🚧 (Current)
│   ├── 2.1 Database Config
│   │   └── Decision: **SQLite** (Selected for Dev)
│   ├── 2.2 Repository Impl ✅
│   │   └── Decision: **EntityManager** vs EntityRepository (Selected Manager)
│   └── 2.3 Migration (NEXT STEP 🔴)
│
├── **Phase 3: Application** (Pending)
│   └── Use Cases (Create, Get, Update...)
│
├── **Phase 4: Presentation** (Pending)
│   └── Controllers
│
└── **Phase 5: Integration** (Pending)
    └── Module Setup
```
