import express from 'express';
import { createBullBoard } from '@bull-board/api';
import { BullAdapter } from '@bull-board/api/bullAdapter';
import { ExpressAdapter } from '@bull-board/express';
import { bullBoardQueues } from './config';
import { addEmailJob } from './queues/email.queue';
import { addTestJob, addTestJobWithRetries } from './queues/test.queue';

const serverAdapter = new ExpressAdapter();
serverAdapter.setBasePath('/admin/queues');

createBullBoard({
  queues: bullBoardQueues.map((queue) => new BullAdapter(queue)),
  serverAdapter: serverAdapter,
});

const app: express.Application = express();

app.use('/admin/queues', serverAdapter.getRouter());
app.use(express.json());

app.post('/send-email', (req, res) => {
  addEmailJob(req.body);
  res.json({ message: 'Email job added' });
});

app.post('/add-test-job', (req, res) => {
  const { withRetries, ...data } = req.body;
  if (withRetries) {
    addTestJobWithRetries(data);
    res.json({ message: 'Test job added with retry strategy' });
  } else {
    addTestJob(data);
    res.json({ message: 'Test job added' });
  }
});

export default app;
