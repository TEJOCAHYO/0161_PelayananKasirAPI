import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

import pool from '../config/database.js';

import authRoutes from './routes/auth.routes.js';
import userRoutes from './routes/user.routes.js';
import menuCategoryRoutes from './routes/menuCategory.routes.js';
import menuRoutes from './routes/menu.routes.js';
import transactionRoutes from './routes/transaction.routes.js';
import expenseCategoryRoutes from './routes/expenseCategory.routes.js';
import expenseRoutes from './routes/expense.routes.js';
import cashClosingRoutes from './routes/cashClosing.routes.js';
import reportRoutes from './routes/report.routes.js';

import {
    autentikasi,
    hanyaPeran
} from './middleware/auth.middleware.js';

dotenv.config();

const app = express();

