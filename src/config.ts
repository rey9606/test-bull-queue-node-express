import { QueueOptions } from 'bull';

const redisConfig = {
  host: 'localhost',
  port: 6379,
};

export const bullBoardQueues: any[] = [];

export const queueOptions: QueueOptions = {
  redis: redisConfig,
};
