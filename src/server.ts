import { app } from './app';
import { env } from '@/shared/config/env';

const PORT = env.PORT || 3333;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});