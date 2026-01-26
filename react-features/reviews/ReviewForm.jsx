import { useState } from "react"

export default function ReviewForm({onReviewSubmit}) {
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !comment.trim()) {
      alert('名前とコメントを入力してください');
      return;
    }

    const newReview = {
      id: Date.now(),
      name: name.trim(),
      comment: comment.trim(),
      date: new Date().toLocaleString('ja-JP')
    }

    onReviewSubmit(newReview);

    setName('');
    setComment('');
  }

  return (
    <form onSubmit={handleSubmit} className="review-form">
      <p className="review-form-title">レビューを投稿しましょう！</p>
      <div className="review-form-group">
        <label className="review-form-label">お名前</label>
        <input
          type="text"
          className="review-form-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="お名前を入力してください"
        />
      </div>
      <div className="review-form-group">
        <textarea
          className="review-form-textarea"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="レビューを入力してください"
        />
      </div>
      <button type="submit" className="review-form-submit btn btn-primary">送信</button>
    </form>
  )
}