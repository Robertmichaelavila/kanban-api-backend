// modules/tasks/domain/Task.ts
export class Task {
  constructor(
    public title: string,
    public description: string,
    public dueDate: Date
  ) {
    if (!title) throw new Error('Title is required');
  }
}