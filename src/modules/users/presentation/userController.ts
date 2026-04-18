import { NextFunction, Request, Response } from 'express'
import { CreateUserUseCase } from '../application/createUserCase';
import { AddUserToProjectUseCase } from '../application/addUserToProjectUseCase';
import { RemoveUserFromProjectUseCase } from '../application/removeUserFromProjectUseCase';
import { UpdateUserRoleUseCase } from '../application/updateUserRoleUseCase';
import { ChangePasswordUseCase } from '../application/changePasswordUseCase';
import { DeleteUserUseCase } from '../application/deleteUserUseCase';
import { GetMeUseCase } from '../application/getMeUseCase';
import { userRepository } from '../infrastructure/userRepository';
import { isProjectAuth, getProjectMember } from '@/shared/utils/permissions';
import { CreateUserSchema, AddUserToProjectSchema, ChangePasswordSchema, UpdateUserRoleSchema, PaginationSchema } from '@/modules/users/application/dtos';
import { ZodError } from 'zod';
import { formatZodError } from '@/shared/utils/zod-error';

const createUser = new CreateUserUseCase();
const addUser = new AddUserToProjectUseCase();
const removeUser = new RemoveUserFromProjectUseCase();
const updateRole = new UpdateUserRoleUseCase();
const changePassword = new ChangePasswordUseCase();
const deleteUser = new DeleteUserUseCase();
const getMeUseCase = new GetMeUseCase();

export class UserController {

  /**
   * @openapi
   * /users:
   *   post:
   *     summary: Create a new user
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/CreateUserInput'
   *     responses:
   *       201:
   *         description: User created
   */
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const validatedData = CreateUserSchema.parse(req.body);
      const result = await createUser.execute(validatedData);

      res.status(201).json(result);
    } catch (e) { 
      if (e instanceof ZodError) {
        return res.status(400).json({ errors: formatZodError(e) });
      }
      next(e);
    }
  }

  async addToProject(req: Request, res: Response, next: NextFunction) {
    try {
      const { projectId } = req.params;
      const userId = req.user.id;

      if (!(await isProjectAuth(userId, projectId))) {
        return res.status(403).json({ error: 'Only AUTH' });
      }

      const validatedData = AddUserToProjectSchema.parse(req.body);
      const result = await addUser.execute({ ...validatedData, projectId });

      res.json(result);
    } catch (e) { 
      if (e instanceof ZodError) {
        return res.status(400).json({ errors: formatZodError(e) });
      }
      next(e);
    }
  }

  async remove(req: Request, res: Response, next: NextFunction) {
    try {
      const { projectId, userId } = req.params;

      if (!projectId || !userId) throw new Error('Missing params');

      await removeUser.execute(userId, projectId);

      res.json({ ok: true });
    } catch (e) { next(e); }
  }

  async updateRole(req: Request, res: Response, next: NextFunction) {
    try {
      const { projectId, userId } = req.params;
      const validatedData = UpdateUserRoleSchema.parse(req.body)

      const member = await getProjectMember(userId, projectId);
      if (!member) return res.status(404).json({ error: 'Not found' });

      const result = await updateRole.execute(userId, projectId, validatedData);
      res.json(result);
    } catch (e) { 
      if (e instanceof ZodError) {
        return res.status(400).json({ errors: formatZodError(e) });
      }
      next(e);
    }
  }

  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const { page, limit } = PaginationSchema.parse(req.query);
      const users = await userRepository.findAll(page, limit);
      res.json({ data: users, page, limit });

      res.json(users);
    } catch (e) { next(e); }
  }

  async changePassword(req: Request, res: Response, next: NextFunction) {
    try {
      const validatedData = ChangePasswordSchema.parse(req.body);
      await changePassword.execute(req.user.id, validatedData);

      res.json({ ok: true });
    } catch (e) {
      if (e instanceof ZodError) {
        return res.status(400).json({ errors: formatZodError(e) });
      }
      next(e);
    }
  }

  async deleteAccount(req: Request, res: Response, next: NextFunction) {
    try {
      await deleteUser.execute(req.user.id);
      res.clearCookie('token');
      res.json({ ok: true });
    } catch (e) { next(e); }
  }

  async getMe(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await getMeUseCase.execute(req.user!.id);

      res.json({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      });
    } catch (error) {
      next(error);
    }
  }
}