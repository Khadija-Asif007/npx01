import Image from "next/image";

// rafce
const HomePage = () => {
  return (
    <section className="text-center space-y-6">
      <h1 className="text-4xl font-bold">Welcome to Our Digital Space</h1>
      <p className="text-lg text-gray-700">
        Discover a place where design meets technology. We craft simple yet
        powerful websites that focus on speed, clarity, and a seamless browsing
        experience for users across all devices.
      </p>
      <div className="flex justify-center">
        <Image
          src="/home.jpg"
          alt="Technology workspace"
          width={600}
          height={400}
          className="rounded-lg shadow-md"
        />
      </div>
    </section>
  );
};

export default HomePage;
