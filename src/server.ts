import app from './app';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(
    `Bull board is available at http://localhost:${PORT}/admin/queues`
  );
});
