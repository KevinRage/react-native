import axios, { AxiosInstance } from 'axios';
import { HttpAdapter } from './http.adpater';

interface Options {
  baseUrl: string;
  params?: Record<string, unknown>;
  headers?: Record<string, unknown>;
}

export class AxiosAdapter implements HttpAdapter {

  private axiosInstance: AxiosInstance;

  constructor(options: Options) {
    this.axiosInstance = axios.create({
      baseURL: options.baseUrl,
      params: options.params,
      headers: options.headers
    })
  }

  async get<T>(url: string, params?: Record<string, unknown>): Promise<T> {
    try {
      const { data } = await this.axiosInstance.get(url, params);
      return data;
    } catch (error) {
      throw new Error(`Error on fetch url : ${url}`);
    }
  }
}
