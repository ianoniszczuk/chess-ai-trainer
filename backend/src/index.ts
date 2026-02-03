import Express from 'express';
import userRoutes from './routes/user.routes.js'
import { authenticate } from './middlewares/auth.middleware.js';

const app = Express();
const PORT = process.env.PORT || 3000;

app.use(Express.json());

app.use(authenticate);

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.use('/users', userRoutes)

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

