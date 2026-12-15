import jwt from 'jsonwebtoken';
import pool from '../../config/database.js';
import { getAccessSecret } from '../utils/token.js';

export async function autentikasi(req, res, next) {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith('Bearer ')) {
        return res.status(401).json({
            success: false,
            message: 'Access token tidak ditemukan'
        });
    }

    let decoded;
    try {
        decoded = jwt.verify(authorization.split(' ')[1], getAccessSecret());
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Access token tidak valid atau sudah kedaluwarsa'
        });
    }
