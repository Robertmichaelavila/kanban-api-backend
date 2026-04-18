export class User {
  constructor(
    public name: string,
    public email: string,
    public password: string,
    public role: 'AUTH' | 'MEMBER'
  ) {
    if (!email.includes('@')) {
      throw new Error('Invalid email');
    }

    if (!password) {
      throw new Error('Password is required');
    }
  }
}