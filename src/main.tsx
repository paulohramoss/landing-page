import React from 'react';
import ReactDOM from 'react-dom/client';
import Page from './Page';
import { initAnalytics } from './lib/analytics';
import './styles/global.css';

initAnalytics();

const container = document.getElementById('root')!;
const app = (
  <React.StrictMode>
    <Page pathname={window.location.pathname} />
  </React.StrictMode>
);

// Em produção o HTML já chega pré-renderizado (bom para o Google): o React
// "hidrata" essa marcação, aproveitando o que já está na tela (inclusive o que
// o visitante já digitou). No `npm run dev` o #root vem vazio e renderizamos do zero.
// O requestAnimationFrame + setTimeout deixa o navegador desenhar a primeira
// tela antes de o React ocupar o processador (melhora o LCP no celular).
if (container.hasChildNodes()) {
  const hydrate = () => ReactDOM.hydrateRoot(container, app);
  if (document.visibilityState === 'visible') {
    requestAnimationFrame(() => setTimeout(hydrate, 0));
  } else {
    // Aba em segundo plano não dispara requestAnimationFrame.
    hydrate();
  }
} else {
  ReactDOM.createRoot(container).render(app);
}
