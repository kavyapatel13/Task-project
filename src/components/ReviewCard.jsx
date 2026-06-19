function ReviewCard({ item }) {
  return (
    <div className="rounded-xl border p-6">
      <p className="mb-4 text-gray-600">
        "{item.text}"
      </p>

      <h4 className="font-semibold">{item.name}</h4>
    </div>
  );
}

export default ReviewCard;