const Contact = () => (
  <div className="p-8 min-h-screen">
    <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
    <form className="max-w-md mx-auto flex flex-col gap-4">
      <input
        type="text"
        placeholder="Your Name"
        className="border p-2 rounded"
      />
      <input
        type="email"
        placeholder="Your Email"
        className="border p-2 rounded"
      />
      <textarea
        placeholder="Your Message"
        className="border p-2 rounded h-32"
      />
      <button className="bg-blue-500 text-white p-2 rounded">
        Send Message
      </button>
    </form>
  </div>
);

export default Contact;
