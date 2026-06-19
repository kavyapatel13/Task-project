function DestinationCard({ item }) {
  return (
    <div className="overflow-hidden rounded-xl shadow-lg">
      <img
        src={item.image}
        alt={item.name}
        className="h-72 w-full object-cover"
      />

      <div className="p-4">
        <h3 className="text-xl font-semibold">
          {item.name}
        </h3>
      </div>
    </div>
  );
}

export default DestinationCard;