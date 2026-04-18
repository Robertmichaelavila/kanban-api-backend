// modules/tasks/presentation/taskStatusController.ts
import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { formatZodError } from '@/shared/utils/zod-error';

import {
  CreateStatusSchema,
  UpdateStatusSchema,
  TaskStatusResponseSchema,
} from '@/modules/tasks/application/dtos/status.dto';
import { ReorderStatusSchema } from '../application/dtos';

import { CreateStatusUseCase } from '@/modules/tasks/application/createStatusUseCase';
import { ListStatusUseCase } from '@/modules/tasks/application/listStatusUseCase';
import { UpdateStatusUseCase } from '@/modules/tasks/application/updateStatusUseCase';
import { DeleteStatusUseCase } from '@/modules/tasks/application/deleteStatusUseCase';
import { ReorderStatusUseCase } from '@/modules/tasks/application/reorderStatusUseCase';

const createStatus = new CreateStatusUseCase();
const listStatus = new ListStatusUseCase();
const updateStatus = new UpdateStatusUseCase();
const deleteStatus = new DeleteStatusUseCase();
const reorderStatus = new ReorderStatusUseCase();

export class TaskStatusController {

  async create(req: Request<{ projectId: string }>, res: Response, next: NextFunction) {
    try {
      const data = CreateStatusSchema.parse(req.body);

      const status = await createStatus.execute(
        data,
        req.user!.id,
        req.params.projectId
      );

      const response = TaskStatusResponseSchema.parse(status);

      res.status(201).json(response);
    } catch (e) {
      if (e instanceof ZodError) {
        return res.status(400).json({ errors: formatZodError(e) });
      }
      next(e);
    }
  }

  async list(req: Request<{ projectId: string }>, res: Response, next: NextFunction) {
    try {
      const statuses = await listStatus.execute(
        req.user!.id,
        req.params.projectId
      );

      const response = statuses.map((task: any) => TaskStatusResponseSchema.parse(task));

      res.json(response);
    } catch (e) {
      if (e instanceof ZodError) {
        return res.status(400).json({ errors: formatZodError(e) });
      }
      next(e);
    }
  }

  async update(req: Request<{ statusId: string }>, res: Response, next: NextFunction) {
    try {
      const data = UpdateStatusSchema.parse(req.body);

      const status = await updateStatus.execute(
        req.params.statusId,
        req.user!.id,
        data
      );

      const response = TaskStatusResponseSchema.parse(status);

      res.json(response);
    } catch (e) {
      if (e instanceof ZodError) {
        return res.status(400).json({ errors: formatZodError(e) });
      }
      next(e);
    }
  }

  async delete(req: Request<{ statusId: string }>, res: Response, next: NextFunction) {
    try {
      const result = await deleteStatus.execute(
        req.params.statusId,
        req.user!.id
      );

      res.json(result);
    } catch (e) {
      next(e);
    }
  }

  async reorder(req: Request<{ projectId: string }>, res: Response, next: NextFunction) {
    console.log('CONTROLLER HIT');
    try {
      const data = ReorderStatusSchema.parse(req.body);

      console.log('REORDER HIT');

      const result = await reorderStatus.execute(
        data,
        req.user!.id,
        req.params.projectId
      );

      res.json(result);
    } catch (e) {
      if (e instanceof ZodError) {
        return res.status(400).json({ errors: formatZodError(e) });
      }
      next(e);
    }
  }
}