import { Entity, PrimaryKey, Property } from '@mikro-orm/core';
import { v4 } from 'uuid';

/**
 * Todo Entity - Domain Model
 *
 * DDD Concept: Entity
 * - Có identity (id) duy nhất - mỗi todo khác nhau dù có cùng title
 * - Có lifecycle riêng - tạo, cập nhật, xóa
 * - Chứa business logic - complete(), uncomplete(), updateInfo()
 *
 * @Entity decorator từ MikroORM - đánh dấu class này là database entity
 */
@Entity({ tableName: 'todos' })
export class Todo {
  /**
   * ID - Identity của entity
   * @PrimaryKey - Khóa chính trong database
   * type: 'uuid' - Dùng UUID thay vì auto-increment number
   */
  @PrimaryKey({ type: 'uuid' })
  id: string = v4();

  /**
   * Title - Tiêu đề của todo
   * @Property() - Đánh dấu là column trong database
   */
  @Property()
  title: string;

  /**
   * Description - Mô tả chi tiết (optional)
   * nullable: true - Có thể null trong database
   */
  @Property({ type: 'text', nullable: true })
  description?: string;

  /**
   * isCompleted - Trạng thái hoàn thành
   * Default: false - Mới tạo thì chưa hoàn thành
   */
  @Property()
  isCompleted: boolean = false;

  /**
   * createdAt - Thời gian tạo
   * Default: new Date() - Tự động set khi tạo
   */
  @Property()
  createdAt: Date = new Date();

  /**
   * updatedAt - Thời gian cập nhật
   * onUpdate: () => new Date() - Tự động update khi save
   */
  @Property({ onUpdate: () => new Date() })
  updatedAt: Date = new Date();

  /**
   * Constructor - Tạo todo mới
   * @param title - Tiêu đề (bắt buộc)
   * @param description - Mô tả (optional)
   */
  constructor(title: string, description?: string) {
    this.title = title;
    this.description = description;
  }

  /**
   * BUSINESS LOGIC: Đánh dấu todo là hoàn thành
   *
   * Domain Rule: Không thể complete một todo đã completed
   * Throw error nếu vi phạm rule
   */
  complete(): void {
    if (this.isCompleted) {
      throw new Error('Todo đã được hoàn thành rồi');
    }
    this.isCompleted = true;
  }

  /**
   * BUSINESS LOGIC: Đánh dấu todo là chưa hoàn thành
   *
   * Domain Rule: Không thể uncomplete một todo chưa completed
   * Throw error nếu vi phạm rule
   */
  uncomplete(): void {
    if (!this.isCompleted) {
      throw new Error('Todo chưa được hoàn thành');
    }
    this.isCompleted = false;
  }

  /**
   * BUSINESS LOGIC: Cập nhật thông tin todo
   *
   * Domain Rule: Title không được rỗng
   * @param title - Tiêu đề mới
   * @param description - Mô tả mới (optional)
   */
  updateInfo(title: string, description?: string): void {
    // Validation - Domain rule
    if (!title || title.trim().length === 0) {
      throw new Error('Title không được để trống');
    }

    this.title = title;
    this.description = description;
  }
}
