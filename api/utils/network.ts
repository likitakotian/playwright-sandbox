import { ZodSchema } from 'zod';
import { apiClient } from '../utils/apiClient';
import logger from '../../utils/logger';
import { AxiosResponse } from 'axios';

type HttpMethod = 'get' | 'post' | 'put' | 'delete';

export default class Network {
    private static async request<T>(
        method: HttpMethod,
        url: string,
        body?: object,
        schema?: ZodSchema<T>
    ): Promise<T> {
        try {
            logger.info(
                `${method.toUpperCase()} ${url}${body ? ` with body: ${JSON.stringify(body)}` : ''}`
            );

            const response: AxiosResponse = await (apiClient as any)[method](url, body);

            if (schema) {
                const result = schema.safeParse(response.data);
                if (!result.success) {
                    logger.error(`Zod validation failed for ${method.toUpperCase()} ${url}`);
                    logger.error(JSON.stringify(result.error.issues, null, 2));
                    throw new Error('Schema validation failed');
                }
                return result.data;
            }

            return response.data as T;
        } catch (err: any) {
            logger.error(`${method.toUpperCase()} ${url} failed: ${err.message}`);
            throw err;
        }
    }

    static get<T>(url: string, schema?: ZodSchema<T>) {
        return this.request<T>('get', url, undefined, schema);
    }

    static post<T>(url: string, body: object, schema?: ZodSchema<T>) {
        return this.request<T>('post', url, body, schema);
    }

    static put<T>(url: string, body: object, schema?: ZodSchema<T>) {
        return this.request<T>('put', url, body, schema);
    }

    static delete<T>(url: string, schema?: ZodSchema<T>) {
        return this.request<T>('delete', url, undefined, schema);
    }
}
