import { useEffect, useState } from "react";
import ReviewList from './ReviewList';
import ReviewForm from './ReviewForm';

export default function ReviewApp() {
  const [reviews, setReviews] = useState([]);

  const loadReviews = () => {
    const storedReviews = localStorage.getItem('reviews');
    if (storedReviews) {
      return JSON.parse(storedReviews);
    }

    return [
      {
        id: 1,
        name: '山田太郎',
        comment: 'とても良い商品でした。品質も良く、長く使えそうです。',
        date: '2024/01/15 10:30'
      },
      {
        id: 2,
        name: '佐藤花子',
        comment: 'デザインがシンプルで使いやすいです。おすすめします！',
        date: '2024/01/20 14:20'
      }
    ];
  }

  const saveReviews = (newReviews) => {
    localStorage.setItem('reviews', JSON.stringify(newReviews));
  }

  const handleReviewSubmit = (newReview) => {
    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);
    saveReviews(updatedReviews)
  }

  useEffect(() => {
    const loadReviews = loadReviews();
    setReviews(loadReviews);
  }, []);

  return (
    <div className="review-app">
      <h2 className="review-app-title">商品レビュー</h2>
      <ReviewForm onReviewSubmit={handleReviewSubmit} />
      <ReviewList reviews={reviews} />
    </div>
  )
}
