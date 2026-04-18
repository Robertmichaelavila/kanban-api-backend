import { Router } from 'express';
import { AuthController } from '@/modules/auth/presentation/authController';
import { UserController } from '@/modules/users/presentation/userController';
import { ProjectController } from '@/modules/projects/presentation/projectController';
import { TaskController } from '@/modules/tasks/presentation/taskController';
import { TaskStatusController } from '@/modules/tasks/presentation/taskStatusController'; // 🔥 novo
import { authMiddleware } from '@/shared/middleware/auth';

const router = Router();

const userController = new UserController();
const authController = new AuthController();
const projectController = new ProjectController();
const taskController = new TaskController();
const taskStatusController = new TaskStatusController();

// health
router.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// auth
router.post('/signup', authController.signup);
router.post('/signin', authController.signin);
router.post('/logout', authController.logout);

// projects
router.post('/projects', authMiddleware, projectController.create);
router.get('/projects', authMiddleware, projectController.list);
router.get('/projects/:id', authMiddleware, projectController.getOne);
router.delete('/projects/:id', authMiddleware, projectController.delete);

// members
router.post('/projects/:projectId/members', authMiddleware, userController.addToProject);
router.delete('/projects/:projectId/members/:userId', authMiddleware, userController.remove);
router.patch('/projects/:projectId/members/:userId', authMiddleware, userController.updateRole);

// 🔥 statuses (KANBAN CORE)
router.get('/projects/:projectId/status', authMiddleware, taskStatusController.list);
router.post('/projects/:projectId/status', authMiddleware, taskStatusController.create);
router.patch('/projects/:projectId/status/reorder', authMiddleware, taskStatusController.reorder);
router.patch('/projects/:projectId/status/:statusId', authMiddleware, taskStatusController.update);
router.delete('/projects/:projectId/status/:statusId', authMiddleware, taskStatusController.delete);

// tasks
router.post('/projects/:projectId/tasks', authMiddleware, taskController.create);
router.get('/projects/:projectId/tasks', authMiddleware, taskController.list);
router.patch('/projects/:projectId/tasks/:taskId', authMiddleware, taskController.update);
router.patch('/projects/:projectId/tasks/:taskId/move', authMiddleware, taskController.move);

// users
router.get('/users', authMiddleware, userController.list);

// current user
router.get('/me', authMiddleware, userController.getMe);
router.post('/change-password', authMiddleware, userController.changePassword);
router.delete('/me', authMiddleware, userController.deleteAccount);

export default router;