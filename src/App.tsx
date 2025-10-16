import { useState } from "react";
import rcpimage from './assets/rcp.gif';
import musicaFondo from "./assets/musica-fondo.mp3.mp3";

function App() {
  const [gameStarted, setGameStarted] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [message, setMessage] = useState("");

  // Lista de pasos del juego con imágenes
  const steps = [
    { text: "Verificar seguridad del entorno", img: "https://upload.wikimedia.org/wikipedia/commons/b/bb/Safety_sign_check_your_surroundings.svg" },
    { text: "Comprobar conciencia de la persona", img: "https://upload.wikimedia.org/wikipedia/commons/5/53/CPR_check_responsiveness.svg" },
    { text: "Llamar a emergencias (112 / 911)", img: "https://upload.wikimedia.org/wikipedia/commons/3/3b/Phone_icon.svg" },
    { text: "Iniciar compresiones torácicas", img: "https://upload.wikimedia.org/wikipedia/commons/2/2f/CPR_compresions.svg" },
    { text: "Dar 2 respiraciones de rescate", img: "https://upload.wikimedia.org/wikipedia/commons/a/a9/CPR_breaths.svg" },
  ];

  // Función para manejar los clics del juego
  const handleStepClick = (index: number) => {
    if (index === currentStep) {
      const next = currentStep + 1;
      setCurrentStep(next);
      if (next === steps.length) {
        setMessage("🏆 ¡Excelente! ¡Salvaste una vida! ❤️");
        setGameStarted(false);
      }
    } else {
      setMessage("❌ Orden incorrecto. Intenta nuevamente.");
      setCurrentStep(0);
    }
  };

  const startGame = () => {
    setGameStarted(true);
    setCurrentStep(0);
    setMessage("🕹️ Haz clic en los pasos del RCP en el orden correcto");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-100 to-white text-gray-800">
      
      {/* AUDIO DE FONDO */}
      <audio src={musicaFondo} autoPlay loop className="hidden" />

      {/* HEADER */}
      <header className="bg-red-600 text-white py-6 shadow-lg">
        <h1 className="text-4xl font-bold text-center">RCP: Reanimación Cardiopulmonar</h1>
        <p className="text-center text-lg mt-2">Guía interactiva para salvar vidas 🩺</p>
      </header>

      {/* SECCIÓN PRINCIPAL */}
      <section className="flex flex-col items-center justify-center text-center py-10 px-6">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/9/9b/CPR_training.jpg"
          alt="RCP en acción"
          className="rounded-2xl shadow-2xl w-full max-w-2xl mb-6"
        />
        <p className="max-w-2xl text-lg">
          La <strong>Reanimación Cardiopulmonar (RCP)</strong> es una técnica de emergencia que puede salvar la vida de una persona que ha dejado de respirar o cuyo corazón ha dejado de latir. 
          Aprenderla correctamente puede marcar la diferencia entre la vida y la muerte.
        </p>
      </section>

      {/* GIF */}
      <section>
        <img src={rcpimage} alt="Demostración RCP" className="w-96 mx-auto mb-6 rounded-2xl shadow-lg" />
      </section>

      {/* JUEGO INTERACTIVO */}
      <section className="py-16 bg-white text-center">
        <h2 className="text-3xl font-bold text-red-700 mb-6">🎮 Juego Interactivo: ¡Practica el RCP!</h2>

        {!gameStarted ? (
          <button
            onClick={startGame}
            className="bg-green-600 text-white px-6 py-3 rounded-xl shadow hover:bg-green-700 transition-all"
          >
            Iniciar juego
          </button>
        ) : (
          <div className="max-w-4xl mx-auto mt-8">
            <p className="text-lg mb-6 font-medium">{message}</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {steps.map((step, index) => (
                <button
                  key={index}
                  onClick={() => handleStepClick(index)}
                  className="bg-red-50 hover:bg-red-100 active:bg-red-200 text-gray-800 font-medium py-4 px-3 rounded-2xl shadow-md transition-all flex flex-col items-center justify-center"
                >
                  <img
                    src={step.img}
                    alt={step.text}
                    className="w-28 h-28 object-contain mb-3"
                  />
                  <span>{step.text}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {message && (
          <p className="mt-8 text-xl font-semibold text-gray-700">{message}</p>
        )}
      </section>

      {/* SECCIÓN EDUCATIVA */}
      <section className="px-6 py-12 bg-red-50 text-center">
        <h2 className="text-3xl font-semibold text-red-700 mb-4">Pasos de la RCP</h2>
        <p className="max-w-2xl mx-auto text-lg mb-6">
          Sigue el protocolo <strong>C-A-B</strong> (Compresiones, Vía aérea, Respiración). 
          Repite el ciclo hasta que llegue ayuda médica o la persona recupere signos vitales.
        </p>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl shadow p-6">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/2/2f/CPR_compresions.svg"
              alt="Compresiones torácicas"
              className="rounded-lg mb-4"
            />
            <h3 className="text-xl font-semibold text-red-700 mb-2">1️⃣ Compresiones</h3>
            <p>Presiona fuerte y rápido en el centro del pecho (100–120 por minuto, 5 cm de profundidad).</p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/f/f9/CPR_airway.svg"
              alt="Abrir vía aérea"
              className="rounded-lg mb-4"
            />
            <h3 className="text-xl font-semibold text-red-700 mb-2">2️⃣ Vía aérea</h3>
            <p>Inclina la cabeza hacia atrás y levanta el mentón para abrir el paso del aire.</p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/a/a9/CPR_breaths.svg"
              alt="Respiraciones"
              className="rounded-lg mb-4"
            />
            <h3 className="text-xl font-semibold text-red-700 mb-2">3️⃣ Respiraciones</h3>
            <p>Da 2 respiraciones cortas y observa si el pecho se eleva. Luego vuelve a las compresiones.</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-red-700 text-white text-center py-6 mt-10">
        <p className="text-lg">🩺 Aprende RCP, salva vidas ❤️</p>
        <p className="text-sm mt-2">Fuente: Cruz Roja & OMS</p>
      </footer>
    </div>
  );
}

export default App;
