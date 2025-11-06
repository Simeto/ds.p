import { Button, Color } from '@ds.p/components';
import React from 'react';
import ReactDOM from 'react-dom/client';
import '@ds.p/scss/src/dist/global.css';
import '@ds.p/scss/src/dist/Button.css';
import '@ds.p/scss/src/dist/Utilities.css';

const App = () => (
  <div>
    <h1>Hello Playground</h1>
    <Button className={'dsp-button-container'} label="Click Me" />
    <Color hexCode={'#000'} width="lg" height="lg" />
  </div>
);

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(<App />);
