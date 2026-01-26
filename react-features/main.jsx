import React from "react";
import { createRoot } from 'react-dom/client';
import ReviewApp from "./reviews";
import RecommendationApp from "./recommendations"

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

function initRecommendationApp() {
  const rootElement = document.getElementById('recommendation-app-root');

  if (!rootElement) {
    console.warn('recommendation-app-root 要素が見つかりません');
    return;
  }

  const root = createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <RecommendationApp />
    </React.StrictMode>
  )
}

function initAllReactApps() {
  initReviewApp();
  initRecommendationApp();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAllReactApps);
} else {
  initAllReactApps();
}