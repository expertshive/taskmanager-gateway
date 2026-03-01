import { Injectable, HttpException, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom, catchError } from 'rxjs';
import { AxiosError, AxiosRequestConfig } from 'axios';
import { Request } from 'express';

@Injectable()
export class TaskProxyService {
  private readonly logger = new Logger(TaskProxyService.name);

  constructor(private http: HttpService) {}

  async forward(req: Request, path: string) {
    const config: AxiosRequestConfig = {
      method: req.method as AxiosRequestConfig['method'],
      url: `/v1${path}`,
      data: req.body,
      params: Object.keys(req.query).length ? req.query : undefined,
      headers: this.buildHeaders(req),
    };

    const response = await firstValueFrom(
      this.http.request(config).pipe(
        catchError((err: AxiosError) => {
          this.logger.error(`Proxy error → task-service: ${err.message}`);
          const status = err.response?.status ?? 502;
          const data = err.response?.data ?? { message: 'Task service unavailable' };
          throw new HttpException(data as object, status);
        }),
      ),
    );

    return response.data;
  }

  private buildHeaders(req: Request): Record<string, string> {
    const headers: Record<string, string> = {
      'content-type': 'application/json',
      'x-forwarded-for': (req.headers['x-forwarded-for'] as string) ?? req.socket.remoteAddress ?? '',
      'x-forwarded-by': 'gateway',
    };

    if (req.headers.authorization) {
      headers['authorization'] = req.headers.authorization;
    }

    return headers;
  }
}
