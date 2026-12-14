import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CurrentClient } from '../../../shared/decorators/client-info-decorator';
import { ResponseMessage } from '../../../shared/decorators/response-message-decorator';
import type { ClientInfo } from '../../../shared/types/client-info';
import { toDto } from '../../../shared/utils/to-dto';
import { CurrentAdminSession } from '../decorators/current-admin-session-decorator';
import {
  AdminSessionDto,
  AdminSessionStatusDto,
  AdminSignInDto,
} from '../dto/admin-site-dto';
import { AdminSessionGuard } from '../guards/admin-session-guard';
import { AdminSiteService } from '../services/admin-site-service';
import type { AdminSession } from '../types/admin-session';

@Controller('admin/session')
export class AdminSiteController {
  constructor(private readonly admin: AdminSiteService) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  @ResponseMessage('Signed in')
  signIn(
    @Body() body: AdminSignInDto,
    @CurrentClient() client: ClientInfo,
  ): Promise<AdminSessionDto> {
    return this.admin.signIn(body.passcode, client.ip);
  }

  @Get()
  @UseGuards(AdminSessionGuard)
  current(@CurrentAdminSession() session: AdminSession): AdminSessionStatusDto {
    return toDto(AdminSessionStatusDto, { expiresAt: session.expiresAt });
  }

  @Delete()
  @UseGuards(AdminSessionGuard)
  @HttpCode(HttpStatus.OK)
  @ResponseMessage('Signed out')
  async signOut(@CurrentAdminSession() session: AdminSession): Promise<null> {
    await this.admin.signOut(session.id);
    return null;
  }
}
