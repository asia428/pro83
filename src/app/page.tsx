export default function Home() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-center min-h-screen px-8 bg-gradient-to-br from-black via-gray-900 to-black text-white">
      
      {/* Left Side - Text Content */}
      <div className="flex-1 text-center md:text-left space-y-6">
        <h1 className="text-6xl md:text-7xl font-extrabold tracking-wide neon-text-red">
          Gaming Hub 🎮
        </h1>
        <p className="text-lg text-gray-400 max-w-md">
          Welcome to the future of gaming. Explore latest titles, neon UI and immersive designs.  
          Built with Next.js 15 + Tailwind CSS.
        </p>
        <button className="px-8 py-3 bg-gradient-to-r from-red-500 to-purple-600 text-white font-bold rounded-lg shadow-[0_0_20px_#ff0000] hover:shadow-[0_0_40px_#ff00ff] transition">
          Start Playing
        </button>
      </div>

      {/* Right Side - Gaming Image */}
      <div className="flex-1 flex justify-center mt-10 md:mt-0">
        <img
          src="aaaa.jfif"
          alt="Gaming"
          className="w-96 h-72 rounded-xl object-cover border-4 border-purple-600 shadow-[0_0_30px_#ff00ff]"
        />
      </div>
    </section>
  );
}
