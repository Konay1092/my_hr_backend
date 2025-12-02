// const pool = require('../../../config/db');

// const SystemUserModel = {
//   create: async (user) => {
//     const [res] = await pool.query(
//       'INSERT INTO system_users (name, email, password_hash, user_type, avatar_url) VALUES (?, ?, ?, ?, ?)',
//       [user.name, user.email, user.password_hash, user.user_type || 'STAFF', user.avatar_url || null]
//     );
//     return res.insertId;
//   },
//   findByEmail: async (email) => {
//     const [rows] = await pool.query('SELECT * FROM system_users WHERE email = ?', [email]);
//     return rows[0];
//   },
//   findById: async (id) => {
//     const [rows] = await pool.query('SELECT id, name, email, user_type, avatar_url FROM system_users WHERE id = ?', [id]);
//     return rows[0];
//   }
// };

// module.exports = SystemUserModel;
import prisma from "../../../config/prismaClient"; // adjust path
import type { SystemUser } from "@prisma/client";

/* -------------------------------------------------------------
 * GET SYSTEM USERS LIST (with pagination & search)
 * ------------------------------------------------------------- */
export const getSystemUsers = async (
  offset: number,
  limit: number,
  search?: string
) => {
  const whereClause = search
    ? {
        name: {
          contains: search,
        },
      }
    : {};

  const [data, totalItems] = await Promise.all([
    prisma.systemUser.findMany({
      where: whereClause,
      skip: offset,
      take: limit,
      orderBy: { id: "desc" },
    }),
    prisma.systemUser.count({ where: whereClause }),
  ]);

  return { data, totalItems };
};

/* -------------------------------------------------------------
 * FIND BY EMAIL
 * ------------------------------------------------------------- */
export const findByEmail = async (email: string) => {
  return prisma.systemUser.findUnique({
    where: { email },
  });
};

/* -------------------------------------------------------------
 * FIND BY ID
 * ------------------------------------------------------------- */
export const findById = async (id: number) => {
  return prisma.systemUser.findUnique({
    where: { id },
    include: {
      roles: {
        include: {
          role: true,
        },
      },
    },
  });
};

/* -------------------------------------------------------------
 * CREATE SYSTEM USER
 * ------------------------------------------------------------- */
export const createSystemUser = async (data: {
  name: string;
  email: string;
  passwordHash: string;
  avatarUrl?: string | null;
}) => {
  const newUser = await prisma.systemUser.create({
    data: {
      name: data.name,
      email: data.email,
      passwordHash: data.passwordHash,
      avatarUrl: data.avatarUrl ?? null,
    },
  });

  return newUser;
};

/* -------------------------------------------------------------
 * UPDATE SYSTEM USER
 * ------------------------------------------------------------- */
export const updateSystemUser = async (
  id: number,
  data: Partial<SystemUser>
) => {
  return prisma.systemUser.update({
    where: { id },
    data,
  });
};

/* -------------------------------------------------------------
 * DELETE SYSTEM USER
 * ------------------------------------------------------------- */
export const deleteSystemUser = async (id: number) => {
  // 1. Remove system roles assignment
  await prisma.systemUserRole.deleteMany({
    where: { userId: id },
  });

  // 2. Delete user
  return prisma.systemUser.delete({
    where: { id },
  });
};
