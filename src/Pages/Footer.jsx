const Footer = () => {
  return (
    <footer className="bg-gray-100 py-6 text-center mt-8 text-sm text-gray-500">
      <div className="container mx-auto px-4">
        © {new Date().getFullYear()} JobTrack — Connecting Talent with
        Opportunity.
      </div>
    </footer>
  );
};

export default Footer;
