import { APIRequestContext } from '@playwright/test';
import { Logger } from '@utils/Logger';

export class ApiHelper {
  private logger: Logger;

  constructor(private request: APIRequestContext, private baseURL: string) {
    this.logger = new Logger('ApiHelper');
  }

  async get<T>(endpoint: string, headers?: Record<string, string>): Promise<T> {
    this.logger.info(`GET ${endpoint}`);
    const res = await this.request.get(`${this.baseURL}${endpoint}`, { headers });
    const body = await res.json();
    this.logger.debug(`Response ${res.status()}`, body);
    return body as T;
  }

  async post<T>(endpoint: string, data: unknown, headers?: Record<string, string>): Promise<T> {
    this.logger.info(`POST ${endpoint}`);
    const res = await this.request.post(`${this.baseURL}${endpoint}`, { data, headers });
    const body = await res.json();
    this.logger.debug(`Response ${res.status()}`, body);
    return body as T;
  }

  async put<T>(endpoint: string, data: unknown, headers?: Record<string, string>): Promise<T> {
    this.logger.info(`PUT ${endpoint}`);
    const res = await this.request.put(`${this.baseURL}${endpoint}`, { data, headers });
    return (await res.json()) as T;
  }

  async delete(endpoint: string, headers?: Record<string, string>): Promise<number> {
    this.logger.info(`DELETE ${endpoint}`);
    const res = await this.request.delete(`${this.baseURL}${endpoint}`, { headers });
    return res.status();
  }
}
