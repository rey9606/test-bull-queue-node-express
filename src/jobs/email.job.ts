import { Job } from 'bull';

export const emailProcess = async (job: Job) => {
  console.log('Processing email job', job.id);
  console.log('Data:', job.data);
  // Simulate sending an email
  await new Promise((resolve) => setTimeout(resolve, 2000));
  console.log('Email job processed', job.id);
  return { done: true };
};
