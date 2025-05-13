

export const Gallery = () => {
    return (
      <section className="bg-black text-white py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">Gallery (Coming Soon)</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="w-full h-48 bg-gray-800 flex items-center justify-center text-gray-500 text-sm border border-gray-700"
              >
                Placeholder
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };