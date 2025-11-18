import { Job } from 'bull';

export const testJobProcess = async (job: Job) => {
  console.log(`Starting test job ${job.id} with data:`, job.data);

  // Simulate a condition that will cause an error
  if (job.data.shouldFail) {
    console.log(`Job ${job.id} is designed to fail. Throwing error...`);
    throw new Error(`This is a simulated error for job ${job.id}`);
  }

  // Simulate some work
  await new Promise(resolve => setTimeout(resolve, 1500));

  console.log(`Test job ${job.id} completed successfully.`);
  return { result: 'success' };
};
