import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { Provider } from 'react-redux';
import { store } from './store';
import { ProSidebarProvider } from 'react-pro-sidebar';
import { SnackbarProvider } from 'notistack';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Provider store={store}>
    <ProSidebarProvider>
      <SnackbarProvider maxSnack={1}>
        <App />
      </SnackbarProvider>
    </ProSidebarProvider>
  </Provider>
);
