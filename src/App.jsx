/**
 * App.jsx — Root application component
 *
 * Wraps the Counter feature in the full-page layout shell
 * and renders the page footer.
 */

import './App.css';
import Counter from './components/Counter';

function App() {
  return (
    <main className="app">
      <Counter />
      <footer className="app-footer">
        Built with React · useState · Functional Components
      </footer>
    </main>
  );
}

export default App;
