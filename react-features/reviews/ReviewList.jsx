import './styles/review.css'

export default function ReviewList({ reviews = [] }) {

  return (
    <div className="review-list">
      {reviews.length === 0 ? (
        <p className="review-list-empty">まだレビューがありません。最初のレビューを投稿してみませんか？</p>
      ) : (
        <>
          <p className="review-list-title">レビュー一覧 ({reviews.length}件)</p>
          {reviews.map((review) => (
            <div className="review-item" key={review.id}>
              <div className="review-item-header">
                <p className="review-item-name">{review.name}</p>
                <p className="review-item-date">{review.date}</p>
              </div>
              <p className="review-item-comment">{review.comment}</p>
            </div>
          ))}
        </>
      )}
    </div>
  )
}
