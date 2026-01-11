import { defineConfig } from '@mikro-orm/sqlite';
import { Todo } from '../modules/todo/domain/entities/todo.entity';

export default defineConfig({
  entities: [Todo],
  dbName: 'todo.db',
  debug: true,
});
