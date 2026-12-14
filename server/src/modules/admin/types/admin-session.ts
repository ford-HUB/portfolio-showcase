import { Request } from 'express';

export interface AdminSession {
  id: number;
  expiresAt: Date;
}

export interface AdminRequest extends Request {
  adminSession?: AdminSession;
}
