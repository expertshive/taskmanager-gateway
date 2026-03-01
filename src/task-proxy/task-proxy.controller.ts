import {
  Controller,
  All,
  Req,
  Param,
  UseGuards,
} from '@nestjs/common';
import { Request } from 'express';
import { TaskProxyService } from './task-proxy.service';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';

// Re-use the gateway's own JwtAuthGuard (already globally applied via APP_GUARD pattern in gateway)
// The gateway validates the JWT here before forwarding, and task-service validates again (defense in depth).

@ApiTags('Tasks (proxy → task-service)')
@ApiBearerAuth()
@Controller('tasks')
export class TasksProxyController {
  constructor(private readonly taskProxy: TaskProxyService) {}

  // Tasks CRUD
  @All()
  @ApiOperation({ summary: 'Proxy: POST /tasks (create) or GET /tasks (list)' })
  handleTasks(@Req() req: Request) {
    return this.taskProxy.forward(req, '/tasks');
  }

  @All(':id')
  @ApiOperation({ summary: 'Proxy: GET/PATCH/DELETE /tasks/:id' })
  handleTask(@Req() req: Request, @Param('id') id: string) {
    return this.taskProxy.forward(req, `/tasks/${id}`);
  }

  // Assignees
  @All(':id/assignees')
  @ApiOperation({ summary: 'Proxy: POST /tasks/:id/assignees' })
  handleAssignees(@Req() req: Request, @Param('id') id: string) {
    return this.taskProxy.forward(req, `/tasks/${id}/assignees`);
  }

  @All(':id/assignees/:userId')
  @ApiOperation({ summary: 'Proxy: DELETE /tasks/:id/assignees/:userId' })
  handleAssignee(@Req() req: Request, @Param('id') id: string, @Param('userId') userId: string) {
    return this.taskProxy.forward(req, `/tasks/${id}/assignees/${userId}`);
  }

  // Workflow
  @All(':id/transition')
  @ApiOperation({ summary: 'Proxy: POST /tasks/:id/transition' })
  handleTransition(@Req() req: Request, @Param('id') id: string) {
    return this.taskProxy.forward(req, `/tasks/${id}/transition`);
  }

  // Comments
  @All(':id/comments')
  @ApiOperation({ summary: 'Proxy: POST /tasks/:id/comments' })
  handleComments(@Req() req: Request, @Param('id') id: string) {
    return this.taskProxy.forward(req, `/tasks/${id}/comments`);
  }

  @All(':id/comments/:commentId')
  @ApiOperation({ summary: 'Proxy: PATCH/DELETE /tasks/:id/comments/:commentId' })
  handleComment(
    @Req() req: Request,
    @Param('id') id: string,
    @Param('commentId') commentId: string,
  ) {
    return this.taskProxy.forward(req, `/tasks/${id}/comments/${commentId}`);
  }

  // Attachments
  @All(':id/attachments')
  @ApiOperation({ summary: 'Proxy: POST /tasks/:id/attachments' })
  handleAttachments(@Req() req: Request, @Param('id') id: string) {
    return this.taskProxy.forward(req, `/tasks/${id}/attachments`);
  }

  @All(':id/attachments/:attachmentId')
  @ApiOperation({ summary: 'Proxy: DELETE /tasks/:id/attachments/:attachmentId' })
  handleAttachment(
    @Req() req: Request,
    @Param('id') id: string,
    @Param('attachmentId') attachmentId: string,
  ) {
    return this.taskProxy.forward(req, `/tasks/${id}/attachments/${attachmentId}`);
  }
}
