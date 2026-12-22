import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

import pool from '../../config/database.js';
import {
    createAccessToken,
    createRefreshToken,
    getRefreshSecret,
    hashToken,
    getTokenExpiry
} from '../utils/token.js';
import { autentikasi } from '../middleware/auth.middleware.js';

const router = express.Router();

function formatUserPayload(user) {
    const isAktif = Boolean(user.aktif);
    return {
        id: user.id,
        nama: user.nama,
        name: user.nama,
        username: user.username,
        peran: user.peran,
        role: user.peran,
        aktif: isAktif,
        isActive: isAktif
    };
}

async function simpanRefreshToken(db, userId, token) {
    await db.query(
   