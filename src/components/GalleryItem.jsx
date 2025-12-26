export default function GalleryItem({ item }) {
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <img
        src={item.src}
        alt={item.title}
        className="w-full h-64 object-cover"
        loading="lazy"
      />

      <div className="p-3 text-center">
        <p className="text-lg font-medium">{item.title}</p>
      </div>
    </div>
  );
}
