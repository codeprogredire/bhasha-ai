function NavBar() {
  return (
    <div className="flex justify-between items-center p-6 bg-blue-500">
      <div className="flex items-center">
        <p className="text-2xl font-bold text-white text-center">Bhasha AI</p>
      </div>
      <div className="flex items-center">
        <a href="" className="text-white text-2xl font-bold">About</a>
      </div>
    </div>
  );
}

export default NavBar;