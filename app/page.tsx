"use client";

import Image from "next/image";
import { FormEvent } from "react";
import { motion } from "framer-motion";
export default function Home() {
  async function enviarEncuesta(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;

   const datos = {
  objeto: (form.elements.namedItem("objeto") as HTMLSelectElement).value,
  precio: (form.elements.namedItem("precio") as HTMLSelectElement).value,
  idea: (form.elements.namedItem("idea") as HTMLTextAreaElement).value,
  email: (form.elements.namedItem("email") as HTMLInputElement).value,
};
   try {
  await fetch("/api/encuesta", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(datos),
  });

  alert("🎉 ¡Gracias por responder!");
  form.reset();
} catch (err) {
  alert("Ha ocurrido un error.");
  console.error(err);
}
     
  }

  return (
<main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-black text-white">

{/* Luces de fondo */}
<div className="absolute -top-48 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-cyan-10 opacity-20 blur-2xl"></div>

<div className="absolute bottom-[-250px] left-[-150px] w-[500px] h-[500px] rounded-full bg-blue-500 opacity-20 blur-3xl"></div>

<div className="absolute top-40 right-[-180px] w-[450px] h-[450px] rounded-full bg-violet-500 opacity-20 blur-3xl"></div>
  {/* Fondo */}
  <div className="absolute inset-0 -z-10 overflow-hidden">

    <div className="absolute -top-40 left-1/2 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[180px]"/>

    <div className="absolute bottom-0 left-0 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[160px]"/>

    <div className="absolute top-1/3 right-0 h-[400px] w-[400px] rounded-full bg-purple-500/10 blur-[150px]"/>

  </div>
      {/* HERO */}
<motion.section
  className="flex flex-col items-center justify-center text-center px-6 pt-32 pb-20"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 1 }}>


   <Image
  src="/images/logo.png"
  alt="NEX SmartKey"
  width={400}
  height={160}
  className="h-40 w-auto"
  priority
/>

        <motion.p
  className="text-2xl text-gray-300 max-w-3xl"
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.4, duration: 0.8 }}>
          El llavero inteligente que encuentra tus llaves, localiza tu móvil y
          te avisa antes de que los pierdas.
        </motion.p>

   <motion.button
onClick={() => {
  const seccion = document.getElementById("inicio");
  if (seccion) {
    window.scrollTo({
      top: seccion.offsetTop - 80,
      behavior: "smooth",
    });
  }
}}
initial={{ opacity: 0, scale: 0.8 }}
animate={{ opacity: 1, scale: 1 }}
transition={{ delay: 0.7 }}
whileHover={{
  scale: 1.08,
  boxShadow: "0 0 40px rgb(34 211 238)",
}}
whileTap={{ scale: 0.95 }}
  className="mt-10 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-8 py-4 rounded-full font-bold transition-all duration-300 hover:scale-105">
 SmartKey es para ti
</motion.button>

       <div className="mt-16 flex justify-center px-6">
  <motion.div
    animate={{ y: [0, -18, 0] }}
    transition={{
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  >
    <Image
      src="/images/smartkey.png"
      alt="NEX SmartKey"
      width={1400}
      height={1400}
      priority
      className="w-full max-w-6xl h-auto rounded-3xl shadow-2xl"
    />
  </motion.div>
</div>
     </motion.section>
    {/* BENEFICIOS */}
<motion.section
id="beneficios"
  className="scroll-mt-28max-w-5xl mx-auto px-6 py-20"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
>
  <h2 className="text-4xl font-bold text-center mb-12">
    ¿Qué hace SmartKey?
  </h2>

  <div className="grid md:grid-cols-2 gap-10">

    <motion.div
      className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -10, scale: 1.03 }}
    >
      <h3 className="text-2xl font-bold mb-3 text-cyan-300">
        🔑 Encuentra tus llaves
      </h3>

      <p className="text-gray-300 leading-7">
        Haz sonar tu SmartKey desde la aplicación y encuentra tus llaves en segundos, incluso si están escondidas entre cojines o debajo de muebles.
      </p>
    </motion.div>

    <motion.div
      className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      viewport={{ once: true }}
      whileHover={{ y: -10, scale: 1.03 }}
    >
      <h3 className="text-2xl font-bold mb-3 text-cyan-300">
        📱 Encuentra tu móvil
      </h3>

      <p className="text-gray-300 leading-7">
        Pulsa el botón de SmartKey y tu teléfono empezará a sonar, incluso aunque esté en modo silencio.
      </p>
    </motion.div>

    <motion.div
      className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      viewport={{ once: true }}
      whileHover={{ y: -10, scale: 1.03 }}
    >
      <h3 className="text-2xl font-bold mb-3 text-cyan-300">
        📍 Última ubicación
      </h3>

      <p className="text-gray-300 leading-7">
        Consulta desde la aplicación el último lugar donde estuvo tu SmartKey para recuperarlo rápidamente.
      </p>
    </motion.div>

    <motion.div
      className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      viewport={{ once: true }}
      whileHover={{ y: -10, scale: 1.03 }}
    >
      <h3 className="text-2xl font-bold mb-3 text-cyan-300">
        🚨 Avisos inteligentes
      </h3>

      <p className="text-gray-300 leading-7">
        Recibe una notificación antes de alejarte demasiado de tus llaves para evitar perderlas.
      </p>
    </motion.div>

  </div>
</motion.section>

 {/* ESPECIFICACIONES */}
<section
  id="especificaciones"
  className="scroll-mt-28 w-full px-10 py-24"
>
  <h2 className="text-5xl font-bold text-center mb-16">
    Especificaciones
  </h2>

  <div className="w-full rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-xl p-10">

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">

      <motion.div
        className="rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 backdrop-blur-xl p-10 flex flex-col items-center text-center transition-all duration-300"
        whileHover={{
          y: -10,
          scale: 1.04,
          boxShadow: "0 0 40px rgba(34,211,238,0.25)",
        }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="text-8xl mb-6"></div>

        <h3 className="text-4xl font-bold text-cyan-300">
          120 m
        </h3>

        <p className="text-gray-300 mt-3 text-lg">
          Alcance Bluetooth
        </p>
      </motion.div>

      <motion.div
        className="rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 backdrop-blur-xl p-10 flex flex-col items-center text-center transition-all duration-300"
        whileHover={{
          y: -10,
          scale: 1.04,
          boxShadow: "0 0 40px rgba(34,211,238,0.25)",
        }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        viewport={{ once: true }}
      >
        <div className="text-8xl mb-6"></div>

        <h3 className="text-4xl font-bold text-cyan-300">
          12 meses
        </h3>

        <p className="text-gray-300 mt-3 text-lg">
          Duración de batería
        </p>
      </motion.div>

      <motion.div
        className="rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 backdrop-blur-xl p-10 flex flex-col items-center text-center transition-all duration-300"
        whileHover={{
          y: -10,
          scale: 1.04,
          boxShadow: "0 0 40px rgba(34,211,238,0.25)",
        }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <div className="text-8xl mb-6"></div>

        <h3 className="text-4xl font-bold text-cyan-300">
          IP67
        </h3>

        <p className="text-gray-300 mt-3 text-lg">
          Resistente al agua
        </p>
      </motion.div>

      <motion.div
        className="rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 backdrop-blur-xl p-10 flex flex-col items-center text-center transition-all duration-300"
        whileHover={{
          y: -10,
          scale: 1.04,
          boxShadow: "0 0 40px rgba(34,211,238,0.25)",
        }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
      >
        <div className="text-8xl mb-6"></div>

        <h3 className="text-4xl font-bold text-cyan-300">
          iOS y Android
        </h3>

        <p className="text-gray-300 mt-3 text-lg">
          Compatible con ambos
        </p>
      </motion.div>

    </div>

  </div>
</section>
{/* APP */}
<section
  id="app"
  className="scroll-mt-28 py-32 px-10"
>
  <h2 className="text-5xl font-bold text-center">
    La aplicación NEX SmartKey
  </h2>

  <p className="text-center text-xl text-gray-400 mt-6 mb-16 max-w-3xl mx-auto">
    Una aplicación sencilla, rápida e intuitiva para controlar tu SmartKey
    desde cualquier lugar.
  </p>

  <div className="flex justify-center">
    <motion.div
      className="relative"
     animate={{
  y: [0, -12, 0],
  rotate: [0, 1, 0, -1, 0],
}}
transition={{
  duration: 6,
  repeat: Infinity,
  ease: "easeInOut",
}}
    >
      <div className="absolute inset-0 rounded-full bg-cyan-500/20 blur-[120px]" />
<div className="absolute inset-0 flex items-center justify-center">
  <div className="w-[520px] h-[520px] rounded-full bg-cyan-400/10 blur-[120px]" />
</div>
      <Image
        src="/images/app.png"
        alt="Aplicación SmartKey"
        width={520}
        height={1000}
      className="relative z-10 w-full max-w-[520px] h-auto drop-shadow-[0_0_80px_rgba(34,211,238,0.35)]"
      />
    </motion.div>
  </div>

</section>

           {/* ENCUESTA */}
      <section
  id="encuesta"
  className="scroll-mt-28 max-w-3xl mx-auto px-6 py-20"
>
      
        <h2 className="text-4xl font-bold text-center mb-10">
        Únete al acceso anticipado
        </h2>

        <form
          onSubmit={enviarEncuesta}
          className="bg-gradient-to-b from-slate-900 to-slate-950 p-8 rounded-3xl"
        >
          <div>
            <label className="block mb-2 font-semibold">
              ¿Qué objeto pierdes más?
            </label>

            <select
              name="objeto"
              className="w-full rounded-xl bg-black border border-zinc-700 p-3"
            >
              <option>Llaves</option>
              <option>Cartera</option>
              <option>Mochila</option>
              <option>Auriculares</option>
              <option>Teléfono</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              ¿Cuánto pagarías por SmartKey?
            </label>

            <select
              name="precio"
              className="w-full rounded-xl bg-black border border-zinc-700 p-3"
            >
              <option>10 €</option>
              <option>15 €</option>
              <option>20 €</option>
              <option>25 €</option>
              <option>30 €</option>
              <option>35 €</option>
              <option>40 €</option>
              <option>50 € o más</option>
            </select>
          </div>
<div>
  <label className="block mb-2 font-semibold">
     ¿Qué añadirías para que SmartKey fuera perfecto para ti?
  </label>

  <textarea
    name="idea"
    rows={5}
    placeholder="Escribe aquí cualquier idea o mejora..."
    className="w-full rounded-xl bg-black border border-zinc-700 p-3 resize-none"
  />
</div>
          <div>
            <label className="block mb-2 font-semibold">
              Déjanos tu correo
            </label>

            <input
              type="email"
              name="email"
              required
              placeholder="tu@email.com"
              className="w-full rounded-xl bg-black border border-zinc-700 p-3"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-green-500 py-4 text-xl font-bold hover:bg-green-400 transition"
          >
            🚀 Unirme al acceso anticipado
          </button>
        </form>
      </section>
   {/* FOOTER */}
<footer className="border-t border-white/10 mt-24">

  <div className="max-w-7xl mx-auto px-6 py-16">

    <h2 className="text-3xl font-bold text-cyan-400">
      NEX SmartKey
    </h2>

    <p className="mt-4 text-gray-400 max-w-xl leading-7">
      El llavero inteligente diseñado para que nunca vuelvas a perder
      tus objetos importantes.
    </p>

    

    <div className="mt-12 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">

      <p className="text-gray-500 text-sm">
        © 2026 NEX SmartKey. Todos los derechos reservados.
      </p>

      <p className="text-gray-500 text-sm">
        Diseñado en España 🇪🇸
      </p>

    </div>

  </div>

</footer>
    </main>
  
  
  );
}