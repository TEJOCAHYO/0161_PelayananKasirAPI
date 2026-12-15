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

    try {
        // Role dan status aktif selalu dicek ke database
        const [rows] = await pool.query(
            'SELECT id, username, peran, aktif FROM pengguna WHERE id = ? LIMIT 1',
            [decoded.sub]
        );

        if (rows.length === 0 || !rows[0].aktif) {
            return res.status(403).json({
                success: false,
                message: 'Akun tidak ditemukan atau dinonaktifkan'
            });
        }

        req.user = {
            id: rows[0].id,
            username: rows[0].username,
            peran: rows[0].peran
        };
        next();
    } catch (error) {
        console.error('Auth error:', error);
        return res.status(500).json({
            success: false,
            message: 'Gagal memeriksa akun'
        });
    }
}

export function hanyaPeran(...peranDiizinkan) {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Pengguna belum terautentikasi'
            });
        }

        if (!peranDiizinkan.includes(req.user.peran)) {
            return res.status(403).json({
                success: false,
                message: 'Kamu tidak memiliki izin untuk mengakses fitur ini'
            });
        }

        next();
    };
}
