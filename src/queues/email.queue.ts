import Queue from 'bull';
import { bullBoardQueues, queueOptions } from '../config';
import { emailProcess } from '../jobs/email.job';

const emailQueue = new Queue('email', queueOptions);

emailQueue.process(emailProcess);

emailQueue.on('completed', (job) => {
  console.log(`Job ${job.id} completed`);
});

bullBoardQueues.push(emailQueue);

export const addEmailJob = (data: any) => {
  emailQueue.add(data);
};
