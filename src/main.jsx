import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {Theme} from '@astryxdesign/core/theme';
import {ewowoTheme, ewowoMode} from './theme';
import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Theme theme={ewowoTheme} mode={ewowoMode}>
      <App />
    </Theme>
  </StrictMode>,
);
