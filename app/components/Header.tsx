export default function Header() {
  return (
    // // <header className="fixed top-0 w-full flex justify-end gap-8 p-6 bg-Red-100">
    // <header className="fixed top-0 w-full flex justify-end items-center gap-8 px-10 py-5 bg-BLACK text-WHITE shadow-md">

    <header className="fixed top-0 w-full flex justify-between items-center px-10 py-5 bg-black text-white shadow-md">

      {/* Left side */}
      <a href="/" className="hover:text-blue-400">
        Home
      </a>

      {/* Right side */}
      <div className="flex gap-8">
        <a href="/add" className="hover:text-blue-400">Add Data</a>
        <a href="#Asian" className="hover:text-blue-400">Asian</a>
        <a href="#African" className="hover:text-blue-400">African</a>
        <a href="#Mammoth" className="hover:text-blue-400">Mammoth</a>
      </div>

    </header>
  );
}
