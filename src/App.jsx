import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const posts = [
  {
    title: "Mystical Forest",
    description: "Explore enchanting forests full of life and magic.",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=400&h=250&q=80",
    link: "https://unsplash.com/photos/forest",
    color: "from-green-400 to-lime-400",
  },
  {
    title: "Futuristic Cityscape",
    description: "Dive into vibrant cities with neon lights and tech.",
    image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&h=250&q=80",
    link: "https://unsplash.com/photos/city",
    color: "from-blue-400 to-indigo-500",
  },
  {
    title: "Ocean Adventure",
    description: "Experience the deep blue seas, marine life, and underwater adventures.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&h=250&q=80",
    link: "https://unsplash.com/photos/ocean",
    color: "from-teal-400 to-cyan-500",
  },
];

function App() {
  const [visible, setVisible] = useState([]);

  useEffect(() => {
    setTimeout(() => setVisible(Array(posts.length).fill(true)), 300);
  }, []);

  return (
    <div className="flex flex-col min-h-screen w-full bg-gradient-to-br from-gray-50 to-gray-200">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[70vh] w-full flex items-center justify-center text-center px-4 md:px-8">
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&h=900&q=80"
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-transparent"></div>
        <div className="relative z-10 max-w-5xl">
          <h1 className="text-4xl md:text-6xl font-extrabold animate-gradient mb-6 drop-shadow-xl">
            Discover Unique Worlds
          </h1>
          <p className="text-lg md:text-xl text-gray-100 drop-shadow-md max-w-3xl mx-auto">
            Embark on a journey through captivating stories and immersive adventures crafted with creativity and passion.
          </p>
          <a
            href="#featured"
            className="mt-8 inline-block bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-3 rounded-full font-medium button-bounce shadow-lg hover:shadow-xl transition-shadow"
          >
            Explore Now
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-center bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl my-12 md:my-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600">
          About Me
        </h2>
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 max-w-4xl mx-auto">
          <img
            src="https://images.unsplash.com/photo-1516321318428-562c78df7b0e?auto=format&fit=crop&w=200&h=200&q=80"
            alt="Profile"
            className="w-28 h-28 md:w-32 md:h-32 rounded-full object-cover shadow-lg"
          />
          <p className="text-gray-800 text-base md:text-lg leading-relaxed text-center md:text-left">
            I'm <span className="font-semibold text-indigo-600">Akshar Madan</span>, a passionate web developer and tech enthusiast. 
            I specialize in crafting interactive, visually stunning web experiences using modern frameworks like React and Tailwind CSS. 
            My mission is to build applications that inspire, engage, and connect users worldwide.
          </p>
        </div>
      </section>

      {/* Cards Section */}
      <main id="featured" className="section-center flex-grow py-12 md:py-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 md:mb-12 bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-cyan-600">
          Featured Stories
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 justify-items-center">
          {posts.map((post, index) => (
            <div
              key={index}
              className={`relative rounded-3xl overflow-hidden shadow-xl bg-gradient-to-br ${post.color} animate-fadeInUp card-hover flex flex-col items-center w-full max-w-xs md:max-w-sm`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-48 object-cover img-hover"
              />
              <div className="p-5 flex flex-col justify-between items-center bg-black/50 backdrop-blur-lg w-full h-60">
                <h2 className="text-xl md:text-2xl font-semibold text-white mb-3">{post.title}</h2>
                <p className="text-white/90 text-sm md:text-base mb-4 text-center">{post.description}</p>
                <a
                  href={post.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white px-5 md:px-6 py-2 md:py-3 rounded-full font-medium button-bounce shadow-md hover:shadow-lg transition-shadow"
                >
                  Discover More
                </a>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;