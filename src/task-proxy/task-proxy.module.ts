import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { TaskProxyService } from './task-proxy.service';
import { TasksProxyController } from './task-proxy.controller';

@Module({
  imports: [
    HttpModule.registerAsync({
      useFactory: () => ({
        timeout: 10000,
        baseURL: process.env.TASK_SERVICE_URL ?? 'http://localhost:4002',
      }),
    }),
  ],
  controllers: [TasksProxyController],
  providers: [TaskProxyService],
})
export class TaskProxyModule {}
