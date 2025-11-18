import Queue from 'bull';
import { bullBoardQueues, queueOptions } from '../config';
import { testJobProcess } from '../jobs/test.job';

// 1. Create the new queue
const testQueue = new Queue('test', queueOptions);

// 2. Attach the processor
testQueue.process(testJobProcess);

// 3. Add event listeners for logging
testQueue.on('completed', (job, result) => {
  console.log(`Test job ${job.id} completed with result:`, result);
});

testQueue.on('failed', (job, err) => {
  console.error(`Test job ${job.id} failed with error:`, err.message);
});

// 4. Add the queue to the Bull Board
bullBoardQueues.push(testQueue);

// 5. Export a function to add jobs
export const addTestJob = (data: { shouldFail: boolean; [key: string]: any }) => {
  // Add job with default options
  testQueue.add(data);
};

export const addTestJobWithRetries = (data: { shouldFail: boolean; [key: string]: any }) => {
  // Add job with custom retry options
  testQueue.add(data, { attempts: 3, backoff: { type: 'exponential', delay: 1000 } });
};
