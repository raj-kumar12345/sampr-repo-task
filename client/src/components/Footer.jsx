const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto py-5 text-center">
        <p>
          © {new Date().getFullYear()} ServiceHub.
          All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;