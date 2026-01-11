```mermaid
mindmap
  root((🚀 Start: Project))
    Phase 0: Setup
      ::icon(fa fa-cogs)
      Init Project
      Architecture: Module-First

    Phase 1: Domain
      ::icon(fa fa-heart)
      1.1 Entity (Todo)
      1.2 Interface (ITodoRepository)
      1.3 Events (Skipped)

    Phase 2: Infrastructure
      ::icon(fa fa-database)
      2.1 DB Config (SQLite)
      2.2 Repo Impl (EntityManager)
      2.3 Migration (Next)

    Phase 3: Application
      ::icon(fa fa-tasks)
      Use Cases

    Phase 4: Presentation
      ::icon(fa fa-server)
      Controllers

    Phase 5: Integration
      ::icon(fa fa-plug)
      Modules
```
