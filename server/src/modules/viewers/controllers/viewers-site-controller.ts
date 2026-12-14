import { Controller, Get, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { CurrentClient } from '../../../shared/decorators/client-info-decorator';
import { ResponseMessage } from '../../../shared/decorators/response-message-decorator';
import type { ClientInfo } from '../../../shared/types/client-info';
import { ViewerSummaryDto } from '../dto/viewers-site-dto';
import { ViewersSiteService } from '../services/viewers-site-service';

@Controller('viewers')
export class ViewersSiteController {
  constructor(private readonly viewers: ViewersSiteService) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  @ResponseMessage('Viewer recorded')
  record(@CurrentClient() client: ClientInfo): Promise<ViewerSummaryDto> {
    return this.viewers.record(client);
  }

  @Get()
  summary(): Promise<ViewerSummaryDto> {
    return this.viewers.summary();
  }
}
