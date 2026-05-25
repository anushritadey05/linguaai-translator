import { useState } from "react";
import axios from "axios";

import {
  FaMicrophone,
  FaStop,
  FaLanguage,
  FaTrash,
  FaVolumeUp,
  FaVolumeMute,
  FaCopy,
  FaExchangeAlt,
  FaPlay,
  FaStar,
  FaHistory,
} from "react-icons/fa";

import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";

function App() {

  // Translation States
  const [inputText, setInputText] = useState("");
  const [translated, setTranslated] = useState("");

  // Language States
  const [sourceLanguage, setSourceLanguage] =
    useState("auto");

  const [targetLanguage, setTargetLanguage] =
    useState("hi");

  // Speech Toggle
  const [speechEnabled, setSpeechEnabled] =
    useState(false);

  // History + Favorites
  const [history, setHistory] = useState([]);
  const [favorites, setFavorites] = useState([]);

  const {
    transcript,
    resetTranscript,
    browserSupportsSpeechRecognition,
  } = useSpeechRecognition();

  // Browser Support
  if (!browserSupportsSpeechRecognition) {
    return (
      <div className="text-white text-center mt-10">
        Browser does not support speech recognition.
      </div>
    );
  }

  // Speak Translation
  const speakTranslation = (text) => {

    if (!speechEnabled || !text) return;

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = targetLanguage;

    window.speechSynthesis.speak(speech);
  };

  // Translate Function
  const translateText = async () => {

    const textToTranslate =
      inputText.trim() || transcript;

    if (!textToTranslate.trim()) return;

    try {

      const res = await axios.post(
        "http://127.0.0.1:5000/translate",
        {
          text: textToTranslate,
          source: sourceLanguage,
          target: targetLanguage,
        }
      );

      setTranslated(res.data.translated_text);

      // Save history
      const newHistory = {
        original: textToTranslate,
        translated: res.data.translated_text,
      };

      setHistory((prev) => [
        newHistory,
        ...prev,
      ]);

      speakTranslation(
        res.data.translated_text
      );

    } catch (error) {
      console.error(error);
      alert("Translation failed");
    }
  };

  // Swap Languages
  const swapLanguages = () => {

    if (sourceLanguage === "auto") return;

    const temp = sourceLanguage;

    setSourceLanguage(targetLanguage);

    setTargetLanguage(temp);

    setInputText(translated);

    setTranslated(inputText);
  };

  // Copy Translation
  const copyTranslation = async () => {

    if (!translated) return;

    await navigator.clipboard.writeText(
      translated
    );

    alert("Copied!");
  };

  // Add Favorite
  const addFavorite = () => {

    if (!translated) return;

    const fav = {
      original: inputText || transcript,
      translated,
    };

    setFavorites((prev) => [fav, ...prev]);
  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-blue-950 flex items-center justify-center p-5">

      <div className="backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-8 w-full max-w-3xl">

        {/* Heading */}
        <h1 className="text-4xl font-bold text-white text-center mb-2">
          LinguaAI
        </h1>

        <p className="text-gray-300 text-center mb-6">
          Real-Time AI Voice & Text Translator
        </p>

        {/* Input */}
        <textarea
          value={inputText}
          onChange={(e) =>
            setInputText(e.target.value)
          }
          placeholder="Type in any language..."
          className="w-full bg-black/30 border border-white/10 rounded-2xl p-5 min-h-[120px] text-white text-lg outline-none resize-none"
        />

        {/* Voice Transcript */}
        <div className="bg-black/30 border border-white/10 rounded-2xl p-5 min-h-[100px] text-white text-lg mt-4">
          {transcript || "🎤 Speak something..."}
        </div>

        {/* Language Controls */}
        <div className="grid grid-cols-3 gap-3 mt-4">

          {/* Source Language */}
          <select
            value={sourceLanguage}
            onChange={(e) =>
              setSourceLanguage(e.target.value)
            }
            className="p-3 rounded-xl bg-black/40 text-white border border-white/20"
          >
            <option value="auto">
              Auto Detect
            </option>

            <option value="en">English</option>
            <option value="hi">Hindi</option>
            <option value="bn">Bengali</option>
            <option value="fr">French</option>
            <option value="es">Spanish</option>
            <option value="de">German</option>
            <option value="ja">Japanese</option>
            <option value="ko">Korean</option>
            <option value="ru">Russian</option>
            <option value="ta">Tamil</option>
            <option value="te">Telugu</option>
            <option value="ur">Urdu</option>
            <option value="zh-CN">Chinese</option>
          </select>

          {/* Swap Button */}
          <button
            onClick={swapLanguages}
            className="bg-purple-600 hover:bg-purple-700 transition-all rounded-xl text-white flex items-center justify-center"
          >
            <FaExchangeAlt />
          </button>

          {/* Target Language */}
          <select
            value={targetLanguage}
            onChange={(e) =>
              setTargetLanguage(e.target.value)
            }
            className="p-3 rounded-xl bg-black/40 text-white border border-white/20"
          >

            <option value="en">English</option>
            <option value="hi">Hindi</option>
            <option value="bn">Bengali</option>
            <option value="fr">French</option>
            <option value="es">Spanish</option>
            <option value="de">German</option>
            <option value="ja">Japanese</option>
            <option value="ko">Korean</option>
            <option value="ru">Russian</option>
            <option value="ta">Tamil</option>
            <option value="te">Telugu</option>
            <option value="ur">Urdu</option>
            <option value="zh-CN">Chinese</option>

          </select>

        </div>

        {/* Voice Toggle */}
        <button
          onClick={() =>
            setSpeechEnabled(
              !speechEnabled
            )
          }
          className={`w-full flex items-center justify-center gap-2 p-3 rounded-xl mt-4 transition-all text-white ${
            speechEnabled
              ? "bg-green-600 hover:bg-green-700"
              : "bg-gray-700 hover:bg-gray-800"
          }`}
        >
          {speechEnabled ? (
            <>
              <FaVolumeUp />
              Voice ON
            </>
          ) : (
            <>
              <FaVolumeMute />
              Voice OFF
            </>
          )}
        </button>

        {/* Voice Buttons */}
        <div className="grid grid-cols-2 gap-4 mt-5">

          <button
            onClick={() =>
              SpeechRecognition.startListening({
                continuous: true,
                language: "en-US",
              })
            }
            className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 transition-all text-white p-3 rounded-xl"
          >
            <FaMicrophone />
            Start
          </button>

          <button
            onClick={
              SpeechRecognition.stopListening
            }
            className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 transition-all text-white p-3 rounded-xl"
          >
            <FaStop />
            Stop
          </button>

        </div>

        {/* Translate */}
        <button
          onClick={translateText}
          className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 transition-all text-white p-3 rounded-xl mt-4"
        >
          <FaLanguage />
          Translate
        </button>

        {/* Action Buttons */}
        <div className="grid grid-cols-4 gap-3 mt-4">

          <button
            onClick={copyTranslation}
            className="bg-gray-700 hover:bg-gray-800 p-3 rounded-xl text-white flex items-center justify-center"
          >
            <FaCopy />
          </button>

          <button
            onClick={() =>
              speakTranslation(translated)
            }
            className="bg-gray-700 hover:bg-gray-800 p-3 rounded-xl text-white flex items-center justify-center"
          >
            <FaPlay />
          </button>

          <button
            onClick={addFavorite}
            className="bg-gray-700 hover:bg-gray-800 p-3 rounded-xl text-white flex items-center justify-center"
          >
            <FaStar />
          </button>

          <button
            onClick={() => {
              resetTranscript();
              setInputText("");
              setTranslated("");
            }}
            className="bg-gray-700 hover:bg-gray-800 p-3 rounded-xl text-white flex items-center justify-center"
          >
            <FaTrash />
          </button>

        </div>

        {/* Translation Output */}
        <div className="mt-6 bg-white/10 border border-white/10 rounded-2xl p-5 min-h-[120px] text-white">

          <h2 className="text-xl font-semibold mb-2">
            Translation
          </h2>

          <p className="text-gray-200 text-lg break-words">
            {translated ||
              "Translated text appears here..."}
          </p>

        </div>

        {/* History */}
        <div className="mt-8">

          <h2 className="text-white text-2xl font-bold mb-4 flex items-center gap-2">
            <FaHistory />
            Translation History
          </h2>

          <div className="space-y-3 max-h-[250px] overflow-y-auto">

            {history.length === 0 && (
              <div className="text-gray-400">
                No history yet...
              </div>
            )}

            {history.map((item, index) => (

              <div
                key={index}
                className="bg-white/10 border border-white/10 rounded-xl p-4"
              >

                <p className="text-gray-300">
                  {item.original}
                </p>

                <p className="text-blue-300 mt-2">
                  {item.translated}
                </p>

              </div>

            ))}

          </div>

        </div>

        {/* Favorites */}
        <div className="mt-8">

          <h2 className="text-white text-2xl font-bold mb-4 flex items-center gap-2">
            <FaStar />
            Favorite Translations
          </h2>

          <div className="space-y-3 max-h-[250px] overflow-y-auto">

            {favorites.length === 0 && (
              <div className="text-gray-400">
                No favorites yet...
              </div>
            )}

            {favorites.map((item, index) => (

              <div
                key={index}
                className="bg-white/10 border border-white/10 rounded-xl p-4"
              >

                <p className="text-gray-300">
                  {item.original}
                </p>

                <p className="text-yellow-300 mt-2">
                  {item.translated}
                </p>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;