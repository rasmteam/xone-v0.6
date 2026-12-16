import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import './lab/lab.css';
import './lab/redesign.css';
import { LabToolbar, initLab } from './lab/LabToolbar';

initLab();

createRoot(document.getElementById('root')!).render(<App />);

const labRoot = document.createElement('div');
labRoot.id = 'lab-root';
document.body.appendChild(labRoot);
createRoot(labRoot).render(<LabToolbar />);
