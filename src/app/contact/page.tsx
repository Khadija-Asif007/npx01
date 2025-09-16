import Image from "next/image";

// rafce
const ContactPage = () => {
  return (
    <section className="text-center space-y-6">
      <h1 className="text-3xl font-bold">Let’s Connect</h1>
      <p className="text-lg text-gray-700">
        Whether you have a new idea, need support, or just want to say hello,
        we’re always open to conversations. Reach us anytime at{" "}
        <span className="font-semibold">info@example.com</span> and let’s start
        building something amazing together.
      </p>
      <div className="flex justify-center">
        <Image
          src="/contact.jpg"
          alt="Communication and connection"
          width={600}
          height={400}
          className="rounded-lg shadow-md"
        />
      </div>
    </section>
  );
};

export default ContactPage;
