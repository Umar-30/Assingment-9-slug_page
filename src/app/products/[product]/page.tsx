import Image from "next/image";

export default async function Products({ params }: { params: { product: string } }) {
  const data = await fetch(`https://fakestoreapi.com/products/${params.product}`);
  const res = await data.json();
  console.log(res);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full">
        {/* Dynamic Image */}
        <Image
          src={res.image}
          alt={res.title}
          width={500}
          height={500}
          className="rounded-t-lg w-full h-auto"
        />

        {/* Dynamic Content */}
        <div className="p-6">
          <h2 className="text-gray-800 font-semibold text-lg">{res.title}</h2>
          <div className="flex items-center my-2">
            <span className="text-yellow-500 text-sm">
              {"★".repeat(Math.round(res.rating.rate))}
              {"☆".repeat(5 - Math.round(res.rating.rate))}
            </span>
            <span className="text-gray-500 text-sm ml-2">
              {res.rating.count} Reviews
            </span>
          </div>
          <p className="text-gray-600 text-sm">{res.description}</p>

          {/* Price and Button */}
          <div className="mt-6 flex items-center justify-between">
            <span className="text-gray-800 font-bold text-lg">${res.price}</span>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
