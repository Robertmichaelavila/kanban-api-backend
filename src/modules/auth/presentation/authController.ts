// modules/auth/presentation/AuthController.ts
import { Request, Response, NextFunction } from 'express';
import { SignupUseCase } from '@/modules/auth/application/registerUseCase';
import { SigninUseCase } from '@/modules/auth/application/loginUseCase';
import { LogoutUseCase } from '../application/logoutUseCase';
import { SignupSchema } from '@/modules/auth/application/dtos/signup.dto';
import { SigninSchema } from '@/modules/auth/application/dtos/signin.dto';
import { AuthResponseSchema } from '@/modules/auth/application/dtos/auth.response.dto';
import { ZodError } from 'zod'
import { formatZodError } from '@/shared/utils/zod-error';

const logoutUseCase = new LogoutUseCase();
const signupUseCase = new SignupUseCase();
const signinUseCase = new SigninUseCase();

export class AuthController {
  async signup(req: Request, res: Response, next: NextFunction) {
    try {
      const data = SignupSchema.parse(req.body);

      const user = await signupUseCase.execute(data);

      const response = AuthResponseSchema.parse(user);

      res.status(201).json(response);
    } catch (e) {
      if (e instanceof ZodError) {
        return res.status(400).json({ errors: formatZodError(e) });
      }
      next(e);
    }
  }

  async signin(req: Request, res: Response, next: NextFunction) {
    try {
      const data = SigninSchema.parse(req.body);

      const { user, token } = await signinUseCase.execute(data);

      res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        path: '/',
        maxAge: 60 * 60 * 1000
      });

      const response = AuthResponseSchema.parse(user);

      res.json(response);
    } catch (e) {
      if (e instanceof ZodError) {
        return res.status(400).json({ errors: formatZodError(e) });
      }
      next(e);
    }
  }

  async logout(req: Request, res: Response, next: NextFunction) {
    try {
      await logoutUseCase.execute();

      res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        path: '/'
      });

      res.json({ message: 'Logout successful' });
    } catch (e) {
      next(e);
    }
  }
}