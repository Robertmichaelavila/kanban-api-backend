// modules/projects/presentation/ProjectController.ts
import { Request, Response, NextFunction } from 'express';
import { CreateProjectUseCase } from '@/modules/projects/application/createProjectUseCase';
import { ListProjectsUseCase } from '@/modules/projects/application/listProjectUseCase';
import { GetProjectUseCase } from '@/modules/projects/application/getProjectUseCase';
import { DeleteProjectUseCase } from '@/modules/projects/application/deleteProjectUseCase';
import {
  CreateProjectSchema,
  ProjectResponseSchema
} from '@/modules/projects/application/dtos';
import { ZodError } from 'zod';
import { formatZodError } from '@/shared/utils/zod-error';
import { ProjectAlreadyExistsError } from '@/shared/errors/appError';

const createProject = new CreateProjectUseCase();
const listProjects = new ListProjectsUseCase();
const getProject = new GetProjectUseCase();
const deleteProject = new DeleteProjectUseCase();

export class ProjectController {

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const data = CreateProjectSchema.parse(req.body);

      const project = await createProject.execute(
        data,
        req.user!.id
      );

      const response = ProjectResponseSchema.parse(project);

      res.status(201).json(response);
    } catch (e: any) {
      if (e instanceof ZodError) {
        return res.status(400).json({ errors: formatZodError(e) });
      }

      if (e instanceof ProjectAlreadyExistsError) {
        return res.status(409).json({ error: e.message });
      }

      next(e);
    }
  }

  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const projects = await listProjects.execute(req.user!.id);

      const response = projects.map((p: any) =>
        ProjectResponseSchema.parse(p)
      );

      res.json(response);
    } catch (e) {
      if (e instanceof ZodError) {
        return res.status(400).json({ errors: formatZodError(e) });
      }
      next(e);
    }
  }

  async getOne(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      const project = await getProject.execute(
        req.params.id,
        req.user!.id
      );

      const response = ProjectResponseSchema.parse(project);

      res.json(response);
    } catch (e: any) {
      if (e instanceof ZodError) {
        return res.status(400).json({ errors: formatZodError(e) });
      }

      if (e.message === 'Project not found') {
        return res.status(404).json({ error: e.message });
      }

      if (e.message === 'Access denied') {
        return res.status(403).json({ error: e.message });
      }

      next(e);
    }
  }

  async delete(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      const result = await deleteProject.execute(
        req.params.id,
        req.user!.id
      );

      res.json(result);
    } catch (e) {
      next(e);
    }
  }
}