import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { AdminSiteService } from '../services/admin-site-service';
import type { AdminRequest } from '../types/admin-session';

const BEARER = /^Bearer\s+(\S+)$/i;

@Injectable()
export class AdminSessionGuard implements CanActivate {
  constructor(private readonly admin: AdminSiteService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AdminRequest>();
    const token = BEARER.exec(request.get('authorization') ?? '')?.[1];
    if (!token) throw new UnauthorizedException('Admin sign-in required');

    const session = await this.admin.findSession(token);
    if (!session) {
      throw new UnauthorizedException('Your admin session has expired');
    }
    request.adminSession = session;
    return true;
  }
}
