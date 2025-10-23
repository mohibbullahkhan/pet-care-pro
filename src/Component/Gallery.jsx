import React from "react";

// Static data for the gallery images
const galleryPhotos = [
  {
    id: 1,
    url: "https://i.postimg.cc/rw0PnbR9/71i-B6ksgyw-L-AC-SL1500.jpg",
    alt: "Fluffy golden retriever wrapped in a cozy blanket after grooming",
  },
  {
    id: 2,
    url: "https://i.postimg.cc/7ZGWscJT/Amazon-SB-Assets-OMG-1024x1024.webp",
    alt: "Domestic cat sitting cozy next to a fireplace indoors",
  },
  {
    id: 3,
    url: "https://i.postimg.cc/DwJMjD48/71-Pa-B9jl7s-L-AC-UF350-350-QL50.jpgp",
    alt: "Small dog wearing a red winter jacket enjoying a snowy walk",
  },
  {
    id: 4,
    url: "https://i.postimg.cc/MpMFP4fX/images.jpg",
    alt: "Dog playing fetch with a chew toy in a warm living room",
  },
  {
    id: 5,
    url: "https://i.postimg.cc/Z5BM7gvv/i-Stock-1007122602-20-281-29-1100x.webp",
    alt: "A peaceful chihuahua resting under a soft knitted blanket",
  },
  {
    id: 6,
    url: "https://i.postimg.cc/28Xtxmyv/images-1.jpg",
    alt: "A ginger tabby cat looking intently at the camera",
  },
];

const HappyPawsGallery = () => {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-teal-800 mb-3">
            Happy Paws Gallery 💖
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            See the joy and comfort our services bring! Tag us to be featured.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-5">
          {galleryPhotos.map((photo) => (
            <div
              key={photo.id}
              className="relative w-full h-48 sm:h-64 overflow-hidden rounded-xl shadow-lg group cursor-pointer"
            >
              <img
                src={photo.url}
                alt={photo.alt}
                className="w-full h-full object-cover transition duration-500 group-hover:scale-110 group-hover:brightness-75"
              />

              <div className="absolute inset-0 bg-teal-600/30 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                <span className="text-white text-3xl font-bold opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition duration-300">
                  <span role="img" aria-label="Heart">
                    ❤️
                  </span>
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#"
            className="inline-block px-8 py-3 text-lg font-bold bg-gray-200 text-teal-700 rounded-full shadow-md hover:bg-gray-300 transition duration-300 focus:outline-none focus:ring-4 focus:ring-teal-500 focus:ring-opacity-50"
          >
            Follow Our Instagram
          </a>
        </div>
      </div>
    </section>
  );
};

export default HappyPawsGallery;
