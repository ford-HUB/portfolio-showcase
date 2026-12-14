import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { AdminRequest, AdminSession } from '../types/admin-session';

/** Only valid on routes behind AdminSessionGuard, which sets the session. */
export const CurrentAdminSession = createParamDecorator(
  (_data: unknown, context: ExecutionContext): AdminSession =>
    context.switchToHttp().getRequest<AdminRequest>().adminSession!,
);
