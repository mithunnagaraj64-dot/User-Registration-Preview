import { useState } from 'react';
import './App.css';

function App() {
  // State to store the form field values
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  return (
    <main className="container">
      <div className="card">
        <h1 className="title">User Registration Preview</h1>
        <p className="subtitle">
          Enter your details below to see a live preview.
        </p>

        <form className="form" onSubmit={(event) => event.preventDefault()}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
        </form>

        <section className="preview" aria-label="Live Preview">
          <h2>Live Preview</h2>
          <p className="preview-item">
            <span className="preview-label">Name:</span>
            <span className="preview-value" data-testid="preview-name">
              {name || 'Not entered yet'}
            </span>
          </p>
          <p className="preview-item">
            <span className="preview-label">Email:</span>
            <span className="preview-value" data-testid="preview-email">
              {email || 'Not entered yet'}
            </span>
          </p>
        </section>
      </div>
    </main>
  );
}

export default App;
