import Image from "next/image";

// rafce
const AboutPage = () => {
  return (
    <section className="text-center space-y-6">
      <h1 className="text-3xl font-bold">Who We Are</h1>
      <p className="text-lg text-gray-700">
        Our journey began with a simple idea — to make the web more accessible
        and meaningful. We combine creativity and technical expertise to deliver
        solutions that not only look good but also perform exceptionally well.
      </p>
      <div className="flex justify-center">
        <Image
          src="/about.jpg"
          alt="Team collaboration"
          width={600}
          height={400}
          className="rounded-lg shadow-md"
        />
      </div>
    </section>
  );
};

export default AboutPage;
