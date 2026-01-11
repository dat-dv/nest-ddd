import { Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/core';
import { ITodoRepository } from '../../domain/repositories/todo.repository.interface';
import { Todo } from '../../domain/entities/todo.entity';

/**
 * TodoRepository - Implementation của ITodoRepository
 *
 * Infrastructure Layer:
 * - Implement interface từ Domain
 * - Sử dụng MikroORM EntityManager
 * - Chi tiết kỹ thuật database ở đây
 */
@Injectable()
export class TodoRepository implements ITodoRepository {
  constructor(private readonly em: EntityManager) {}

  async save(todo: Todo): Promise<void> {
    await this.em.persistAndFlush(todo);
  }

  async findById(id: string): Promise<Todo | null> {
    return await this.em.findOne(Todo, { id });
  }

  async findAll(): Promise<Todo[]> {
    return await this.em.find(Todo, {});
  }

  async findByStatus(isCompleted: boolean): Promise<Todo[]> {
    return await this.em.find(Todo, { isCompleted });
  }

  async delete(id: string): Promise<void> {
    const todo = await this.findById(id);
    if (todo) {
      await this.em.removeAndFlush(todo);
    }
  }

  async count(): Promise<number> {
    return await this.em.count(Todo);
  }
}
