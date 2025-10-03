import cors from 'cors';
import express from 'express';
import morgan from 'morgan';

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (_request, response) => {
  response.json({ status: 'ok', message: 'Job Analyzer API is running.' });
});

app.post('/api/snapshot', (request, response) => {
  const { jobTitle, resumeSummary } = request.body ?? {};

  response.json({
    jobTitle,
    resumeSummary,
    receivedAt: new Date().toISOString(),
    nextSteps: [
      'Implement resume and job description parsing.',
      'Integrate skills matching and scoring.',
      'Connect with the AI analysis pipeline.'
    ]
  });
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Job Analyzer API listening on http://localhost:${PORT}`);
});
