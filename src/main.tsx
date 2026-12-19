import { TransitionNotice } from './components/TransitionNotice';
import { createRoot } from 'react-dom/client';
import { App } from './app.tsx';
import './index.css';

const root = createRoot(document.getElementById('app')!);

root.render(
  <>
    {import.meta.env.VITE_SHOW_HANDOFF === 'true' && <TransitionNotice />}
    <App />
  </>,
);
