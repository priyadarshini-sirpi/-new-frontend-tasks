function ImageGallery() {
  return (
    <section className="p-10">
      <h2 className="text-3xl font-bold text-center mb-8">
        Image Gallery
      </h2>

      <div>
        <img
          src="https://picsum.photos/300/200?random=1"
          alt="Gallery"
        />

        <img
          src="https://picsum.photos/300/200?random=2"
          alt="Gallery"
        />

        <img
          src="https://picsum.photos/300/200?random=3"
          alt="Gallery"
        />
      </div>
    </section>
  );
}

export default ImageGallery;