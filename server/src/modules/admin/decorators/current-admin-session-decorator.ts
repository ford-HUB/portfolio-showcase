import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { AdminRequest, AdminSession } from '../types/admin-session';

/** Requires AdminSessionGuard. */
export const CurrentAdminSession = createParamDecorator(
  (_data: unknown, context: ExecutionContext): AdminSession =>
    context.switchToHttp().getRequest<AdminRequest>().adminSession!,
);
