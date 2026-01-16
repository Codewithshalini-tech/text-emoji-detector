export default function BaseCard({ title, children }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 w-full">
      {title && (
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          {title}
        </h3>
      )}
      {children}
    </div>
  );
}
