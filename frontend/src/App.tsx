import { useState } from 'react';
import logo from './assets/logo.svg';

function App() {
  const [jobTitle, setJobTitle] = useState('');
  const [resumeSummary, setResumeSummary] = useState('');

  return (
    <div className="app">
      <header className="app__header">
        <img src={logo} className="app__logo" alt="Job Analyzer logo" />
        <h1>Job Analyzer</h1>
        <p className="app__tagline">
          Kick-start the project by capturing the essential information about the job you are analyzing.
        </p>
      </header>

      <main className="app__main">
        <section className="card">
          <h2>Job Details</h2>
          <label className="field">
            <span>Job Title</span>
            <input
              type="text"
              value={jobTitle}
              onChange={(event) => setJobTitle(event.target.value)}
              placeholder="e.g. Frontend Engineer"
            />
          </label>

          <label className="field">
            <span>Resume Summary</span>
            <textarea
              rows={5}
              value={resumeSummary}
              onChange={(event) => setResumeSummary(event.target.value)}
              placeholder="Summarize the resume highlights here"
            />
          </label>

          <button className="primary-button" type="button">
            Save Snapshot
          </button>
        </section>

        <section className="card">
          <h2>Next Steps</h2>
          <ul>
            <li>Implement file uploads for resumes and job descriptions.</li>
            <li>Connect to the Node.js backend for analysis.</li>
            <li>Iterate on the UI to present insights and recommendations.</li>
          </ul>
        </section>
      </main>
    </div>
  );
}

export default App;
