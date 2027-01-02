// AboutUs.js
import React from "react";

const AboutUs = () => (
  <section
    id="about"
    className="min-h-screen flex flex-col justify-center bg-universal-100 p-12 md:left-64"
  >
    <h2 className="text-4xl font-bold mb-12 text-center text-universal-800">
      About Me
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
      <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
        <h3 className="text-2xl font-bold mb-4 text-universal-700">Background</h3>
        <p className="text-gray-700">
          I'm a full-stack web developer building functional, user-focused
          applications using React, Node.js, and PostgreSQL. I'm currently
          expanding into learning more about Local AI Systems and integrating a local LLM System.
          <br />
          <br />
          I'm looking for a
          developer role where I can contribute to a collaborative team, learn
          from experienced engineers, and build clean, reliable software.
          <br />
          <br />
          I'm usually building PCs for friends, tweaking
          mechanical keyboards, making music in Ableton, or going down rabbit holes.
          <br />
          I collect Yu-Gi-Oh! and Pokémon cards,
          snowboard when I can, and three of the best friends I could ever ask for. I
          cook, I sauna, I collect Le Creuset from Goodwill, and I've been known
          to solve a Rubik's Cube or two.
          <br />
          Family means everything to me, I still
          see mine every single day, and I have a 16.5 year old cat who's been
          with me through it all.
        </p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
        <h3 className="text-2xl font-bold mb-4 text-universal-700">Skills</h3>
        <div className="text-gray-700 space-y-3">
          <div>
            <span className="font-semibold text-universal-600">Frontend:</span>{" "}
            React, JavaScript, HTML5, CSS3, Tailwind, Responsive Design
          </div>
          <div>
            <span className="font-semibold text-universal-600">
              Backend & Servers & Databases:
            </span>{" "}
            Node.js, Express, PostgreSQL, Sequelize, RESTful APIs
          </div>
          <div>
            <span className="font-semibold text-universal-600">
              Tools & Methodology:
            </span>{" "}
            Python, Git, GitHub, Agile, Firebase, Cloudflare, GitHub Pages
          </div>
          <div>
            <span className="font-semibold text-universal-600">Systems:</span>{" "}
            Linux, Windows, macOS
          </div>
          <div>
            <span className="font-semibold text-universal-600">Other:</span>{" "}
             Music Production, Rubik's Cube, PC Building, snowboarding, ADHD levels of concencration, Thrifting, FF7
          </div>
        </div>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
        <h3 className="text-2xl font-bold mb-4 text-universal-700">Experience</h3>
        <p className="text-gray-700">
          I have years of building websites, web applications, APIs and databases. I've worked collaboratively with teams and have experience delivering under a time constraint.  I've shipped a dog walking app, a dating
          app, a Pokémon card tracker, an OSRS stats viewer, a
          multiplayer Who's That Pokémon game, a strain
          lookup tool, a stock watchlist dashboard, a pokemon color pallete viewer, and single page websites for small businesses. All built and deployed
          on my own. I've beaten Cup Head.
          {/* My background is years of building real projects and running my own
          business. I've shipped a dog walking marketplace (LeashPals), a dating
          app (Charm), a Pokémon card tracker, an OSRS stats viewer, a
          multiplayer Who's That Pokémon game powered by Firebase, a strain
          lookup tool, and a stock watchlist dashboard, all built and deployed
          on my own.*/}
        </p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
        <h3 className="text-2xl font-bold mb-4 text-universal-700">Education</h3>
        <div className="text-gray-700">
          <p className="font-semibold text-universal-600 mb-2">
            Self Taught
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default AboutUs;
