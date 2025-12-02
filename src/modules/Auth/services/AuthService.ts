import bcrypt from "bcryptjs";
import * as SystemUserModel from '../models/SystemUserModel';
import jwt from "../../../config/auth";
  // adjust path if needed

/* -------------------------------------------------------------
 * REGISTER SYSTEM USER
 * ------------------------------------------------------------- */
export const registerSystemUser = async ({
  name,
  email,
  password,
}: {
  name: string;
  email: string;
  password: string;
}) => {
  const hashed = await bcrypt.hash(password, 10);

  const newUser = await SystemUserModel.createSystemUser({
    name,
    email,
    passwordHash: hashed,
  });

  return newUser.id;
};

/* -------------------------------------------------------------
 * LOGIN SYSTEM USER
 * ------------------------------------------------------------- */
export const loginSystemUser = async (email: string, password: string) => {
  const user = await SystemUserModel.findByEmail(email);
  if (!user) return null;

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return null;

  const token = jwt.sign({ id: user.id, email: user.email });

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  };
};


