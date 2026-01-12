function Header({ title }) {
  return (
    <header className="w-full bg-gradient-to-r from-teal-400 to-blue-400 text-white py-5 shadow">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-xl text-center font-bold">{title}</h1>
      </div>
    </header>
  );
}

export default Header;
