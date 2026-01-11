import { Todo } from '../entities/todo.entity';

/**
 * ITodoRepository - Repository Interface
 *
 * DDD Concept: Repository Pattern
 * - Interface nằm trong DOMAIN layer
 * - Implementation nằm trong INFRASTRUCTURE layer
 * - Domain không biết database dùng gì (MySQL, Mongo, etc.)
 *
 * Dependency Inversion Principle:
 * - Domain định nghĩa interface (contract)
 * - Infrastructure implement interface
 * - Domain KHÔNG phụ thuộc Infrastructure ✅
 */
export interface ITodoRepository {
  /**
   * Lưu todo vào database
   * - Nếu todo mới (chưa có trong DB) → INSERT
   * - Nếu todo đã tồn tại → UPDATE
   *
   * @param todo - Todo entity cần lưu
   * @returns Promise<void>
   */
  save(todo: Todo): Promise<void>;

  /**
   * Tìm todo theo ID
   *
   * @param id - UUID của todo
   * @returns Promise<Todo | null>
   * - Trả về Todo nếu tìm thấy
   * - Trả về null nếu không tìm thấy
   */
  findById(id: string): Promise<Todo | null>;

  /**
   * Lấy tất cả todos
   *
   * @returns Promise<Todo[]> - Mảng todos
   * - Trả về [] nếu không có todo nào
   */
  findAll(): Promise<Todo[]>;

  /**
   * Tìm todos theo trạng thái completed
   *
   * @param isCompleted - true = đã hoàn thành, false = chưa hoàn thành
   * @returns Promise<Todo[]>
   */
  findByStatus(isCompleted: boolean): Promise<Todo[]>;

  /**
   * Xóa todo khỏi database
   *
   * @param id - UUID của todo cần xóa
   * @returns Promise<void>
   * - Không throw error nếu todo không tồn tại
   */
  delete(id: string): Promise<void>;

  /**
   * Đếm tổng số todos
   *
   * @returns Promise<number> - Số lượng todos
   */
  count(): Promise<number>;
}
