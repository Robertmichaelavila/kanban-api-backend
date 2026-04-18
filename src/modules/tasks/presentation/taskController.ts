// modules/tasks/presentation/TaskController.ts
import { Request, Response, NextFunction } from 'express';
import { CreateTaskUseCase } from '@/modules/tasks/application/createTaskUseCase';
import { ListTasksUseCase } from '@/modules/tasks/application/listTaskUseCase';
import { UpdateTaskUseCase } from '@/modules/tasks/application/updateTaskUseCase';
import { MoveTaskUseCase } from '@/modules/tasks/application/moveTaskUseCase';
import { ZodError } from 'zod';
import { formatZodError } from '@/shared/utils/zod-error';
import { CreateTaskSchema, UpdateTaskSchema, TaskResponseSchema, MoveTaskSchema } from '@/modules/tasks/application/dtos';

const createTask = new CreateTaskUseCase();
const listTasks = new ListTasksUseCase();
const updateTask = new UpdateTaskUseCase();
const moveTask = new MoveTaskUseCase();

export class TaskController {
  async create(req: Request<{ projectId: string }>, res: Response, next: NextFunction) {
    try {
      // 2. Valida entrada com CreateTaskSchema
      const validatedBody = CreateTaskSchema.parse(req.body);

      // 3. Executa o use case
      const task = await createTask.execute({
        ...validatedBody,
        projectId: req.params.projectId,
        userId: validatedBody.userId || req.user!.id
      });

      // 4. Garante saída padronizada com TaskResponseSchema
      const validatedTask = TaskResponseSchema.parse(task);
      res.status(201).json(validatedTask);
    } catch (e) {
      if (e instanceof ZodError) {
        return res.status(400).json({ errors: formatZodError(e) });
      }
      next(e);
    }
  }

  async list(req: Request<{ projectId: string }>, res: Response, next: NextFunction) {
    try {
      const tasks = await listTasks.execute(req.user!.id, req.params.projectId);
      // Valida cada task com TaskResponseSchema
      const validatedTasks = tasks.map((task: any) => TaskResponseSchema.parse(task));
      res.json(validatedTasks);
    } catch (e) {
      if (e instanceof ZodError) {
        return res.status(400).json({ errors: formatZodError(e) });
      }
      next(e);
    }
  }

  async update(req: Request<{ projectId: string; taskId: string }>, res: Response, next: NextFunction) {
    try {
      // 1. Valida entrada com UpdateTaskSchema
      const validatedBody = UpdateTaskSchema.parse(req.body);

      // 2. Executa o use case
      const result = await updateTask.execute(
        req.params.taskId,
        req.user!.id,
        req.params.projectId,
        validatedBody
      );

      // 3. Garante saída padronizada com TaskResponseSchema
      const validatedResult = TaskResponseSchema.parse(result);
      res.json(validatedResult);
    } catch (e) {
      if (e instanceof ZodError) {
        return res.status(400).json({ errors: formatZodError(e) });
      }
      next(e);
    }
  }

  async move(req: Request<{ projectId: string; taskId: string }>, res: Response, next: NextFunction) {
    try {
      const validatedBody = MoveTaskSchema.parse(req.body);

      const result = await moveTask.execute(
        req.params.taskId,
        req.user!.id,
        req.params.projectId,
        validatedBody
      );

      const response = TaskResponseSchema.parse(result);

      res.json(response);
    } catch (e) {
      if (e instanceof ZodError) {
        return res.status(400).json({ errors: formatZodError(e) });
      }
      next(e);
    }
  }

}