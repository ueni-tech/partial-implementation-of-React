import React from "react";
import { createRoot } from 'react-dom/client';
import ReviewApp from "./reviews";

function initReviewApp() {
  const rootElement = document.getElementById('review-app-root');

  if (!rootElement) {
    console.warn('review-app-root 要素が見つかりません');
    return;
  }

  const root = createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <ReviewApp />
    </React.StrictMode>
  )
}

function initAllReactApps() {
  initReviewApp();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAllReactApps);
} else {
  initAllReactApps();
}