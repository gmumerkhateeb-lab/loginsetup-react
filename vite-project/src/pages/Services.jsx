const Services = () => (
  <div className="p-8 min-h-screen">
    <h1 className="text-3xl font-bold mb-6">Our Services</h1>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="bg-white shadow-md rounded-lg p-4">
        <h2 className="font-bold text-xl mb-2">Web Development</h2>
        <p>Building responsive and modern websites using React and Tailwind CSS.</p>
      </div>

      <div className="bg-white shadow-md rounded-lg p-4">
        <h2 className="font-bold text-xl mb-2">UI/UX Design</h2>
        <p>Designing clean and user-friendly interfaces for web and mobile applications.</p>
      </div>

      <div className="bg-white shadow-md rounded-lg p-4">
        <h2 className="font-bold text-xl mb-2">Consulting</h2>
        <p>Providing expert advice on web technologies and project planning.</p>
      </div>
    </div>
  </div>
);

export default Services;
