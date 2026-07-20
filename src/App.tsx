import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, 
  Copy, 
  Check, 
  Sparkles, 
  BookOpen, 
  Layers, 
  Smartphone, 
  X, 
  ArrowRight,
  TrendingUp,
  AlertCircle,
  Clock,
  Compass,
  CornerDownRight,
  Code
} from "lucide-react";
import { STYLES_DATABASE, SlideStyle } from "./stylesData";

const CATEGORIES = [
  "Editorial y Negocios",
  "Pop/Juvenil/Calle",
  "Tipografía",
  "Artístico/Vanguardia",
  "Profesional/Producto/Premium",
  "Deportivo"
];

const EXAMPLES = [
  { label: "📊 Trading y Datos", query: "estoy haciendo una diapositiva de trading, quiero algo serio y con datos" },
  { label: "🌸 Revista Femenina", query: "revista de moda con recortes y un tono rosa callejero juvenil maduro y coqueto" },
  { label: "👾 Retro Startup", query: "diapositivas estilo retro geek pixel art de tecnología para programadores" },
  { label: "📱 Premium Apple", query: "quiero vender un software con mockups de celulares de alta gama y fondo limpio" },
  { label: "⚡ Fitness Extremo", query: "estilo para una marca de gimnasia con mucha acción, velocidad y colores de alto impacto" }
];

// Helper to get category colors
const getCategoryStyles = (category: string) => {
  switch (category) {
    case "Editorial y Negocios":
      return { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-100", accent: "bg-blue-600" };
    case "Pop, Juvenil y Calle":
    case "Pop/Juvenil/Calle":
      return { bg: "bg-pink-50", text: "text-pink-700", border: "border-pink-100", accent: "bg-pink-600" };
    case "Artístico y Vanguardia":
    case "Artístico/Vanguardia":
      return { bg: "bg-purple-50", text: "text-purple-700", border: "border-purple-100", accent: "bg-purple-600" };
    case "Profesional, Producto y Premium":
    case "Profesional/Producto/Premium":
      return { bg: "bg-indigo-50", text: "text-indigo-700", border: "border-indigo-100", accent: "bg-indigo-600" };
    case "Deportivo":
      return { bg: "bg-lime-50", text: "text-lime-800", border: "border-lime-200", accent: "bg-lime-600" };
    default:
      return { bg: "bg-amber-50", text: "text-amber-800", border: "border-amber-200", accent: "bg-amber-600" };
  }
};

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<{ style: SlideStyle; razon: string }[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);

  // Rotate helpful messages during Gemini loading
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLoading) {
      setLoadingStep(0);
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev + 1) % 4);
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const loadingMessages = [
    "Consultando con Gemini 3.5 Flash...",
    "Analizando los detalles de tu descripción...",
    "Buscando los estilos más acordes en el catálogo...",
    "Ordenando recomendaciones por relevancia..."
  ];

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.warn("Clipboard API failed, using manual fallback:", err);
      // Fallback
      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.style.position = "fixed";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand("copy");
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
      } catch (e) {
        alert("No se pudo copiar automáticamente. Por favor selecciona el texto y cópialo manualmente.");
      }
      document.body.removeChild(textArea);
    }
  };

  const executeSearch = async (queryText: string) => {
    const query = queryText.trim();
    if (!query) return;

    setSearchQuery(query);
    setIsLoading(true);
    setError(null);
    setSelectedCategory(null);

    try {
      const response = await fetch("/api/analyze-prompt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description: query })
      });

      if (!response.ok) {
        throw new Error("Respuesta de servidor no exitosa");
      }

      const data = await response.json();

      if (data && Array.isArray(data.opciones)) {
        const mappedResults = data.opciones.map((opt: any) => {
          const matchedStyle = STYLES_DATABASE.find(s => s.id === opt.id);
          return {
            style: matchedStyle,
            razon: opt.razon
          };
        }).filter((item: any) => item.style !== undefined);

        setResults(mappedResults);
        setHasSearched(true);
      } else {
        throw new Error("Formato de respuesta inválido");
      }
    } catch (err) {
      console.error(err);
      setError("No se pudo conectar con el modelo Gemini de forma óptima. Usando motor de palabras clave local...");
      
      // Fast client-side keyword fallback
      const cleanDesc = query.toLowerCase();
      const words = cleanDesc.split(/\s+/).filter(w => w.length > 2);
      
      const scored = STYLES_DATABASE.map(style => {
        let score = 0;
        if (style.nombre.toLowerCase().includes(cleanDesc)) score += 15;
        if (style.categoria.toLowerCase().includes(cleanDesc)) score += 10;
        
        words.forEach(word => {
          if (style.nombre.toLowerCase().includes(word)) score += 5;
          if (style.categoria.toLowerCase().includes(word)) score += 4;
          style.tags.forEach(tag => {
            if (tag.toLowerCase() === word) score += 3;
            else if (tag.toLowerCase().includes(word)) score += 1;
          });
        });
        return { style, score };
      });

      const matchedLocal = scored
        .filter(s => s.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)
        .map(item => ({
          style: item.style,
          razon: `Encontrado mediante coincidencia directa de palabras clave para "${item.style.categoria}" en nuestra base de datos.`
        }));

      if (matchedLocal.length > 0) {
        setResults(matchedLocal);
      } else {
        // Suggested defaults
        setResults([
          {
            style: STYLES_DATABASE.find(s => s.id === "modern-newspaper")!,
            razon: "No encontramos coincidencias exactas para tu descripción. Te sugerimos este estilo editorial de negocios versátil."
          },
          {
            style: STYLES_DATABASE.find(s => s.id === "anti-gravity-artifact")!,
            razon: "Este estilo minimalista premium se adapta sumamente bien a cualquier tipo de tema."
          }
        ]);
      }
      setHasSearched(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeSearch(searchQuery);
  };

  const handleCategoryClick = (catName: string) => {
    setSearchQuery("");
    setError(null);
    setSelectedCategory(catName);
    
    let filtered: SlideStyle[] = [];
    let razonLabel = "";

    if (catName === "Editorial y Negocios") {
      filtered = STYLES_DATABASE.filter(s => s.categoria === "Editorial y Negocios");
      razonLabel = "Estilo formal, profesional y corporativo, diseñado para comunicar seriedad, solidez y análisis de datos.";
    } else if (catName === "Pop/Juvenil/Calle") {
      filtered = STYLES_DATABASE.filter(s => s.categoria === "Pop, Juvenil y Calle");
      razonLabel = "Propuesta vibrante, fresca y contemporánea para audiencias jóvenes, marcas creativas o storytelling dinámico.";
    } else if (catName === "Tipografía") {
      // Find typography related styles
      filtered = STYLES_DATABASE.filter(s => 
        s.prompt_completo.toLowerCase().includes("typography") || 
        s.tags.includes("tipografía") ||
        s.id === "modern-newspaper" ||
        s.id === "sharp-edged-minimalism"
      );
      razonLabel = "Estilos con un potente lenguaje tipográfico y uso creativo del espacio en blanco como elemento gráfico prioritario.";
    } else if (catName === "Artístico/Vanguardia") {
      filtered = STYLES_DATABASE.filter(s => s.categoria === "Artístico y Vanguardia");
      razonLabel = "Conceptos audaces de arte clásico, vaporwave, neón surrealista o acuarelas para presentaciones muy creativas.";
    } else if (catName === "Profesional/Producto/Premium") {
      filtered = STYLES_DATABASE.filter(s => s.categoria === "Profesional, Producto y Premium");
      razonLabel = "Diseño premium sofisticado tipo Apple con mockups 3D limpios, ideal para lanzamientos de startups o software.";
    } else if (catName === "Deportivo") {
      filtered = STYLES_DATABASE.filter(s => s.categoria === "Deportivo");
      razonLabel = "Un diseño atlético, dinámico y veloz, ideal para contenidos de fitness, entrenamientos, competencias o velocidad.";
    }

    const mapped = filtered.map(style => ({
      style,
      razon: razonLabel
    }));

    setResults(mapped);
    setHasSearched(true);
  };

  const handleClear = () => {
    setSearchQuery("");
    setResults([]);
    setSelectedCategory(null);
    setHasSearched(false);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      
      {/* HEADER FIJO OPTIMIZADO PARA MÓVILES */}
      <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm px-4 pt-3 pb-2">
        <div className="max-w-xl mx-auto">
          
          {/* Logo / Nombre de la App */}
          <div className="flex items-center justify-between mb-2">
            <div onClick={handleClear} className="cursor-pointer flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                <Sparkles size={18} className="animate-pulse" />
              </div>
              <div>
                <h1 className="text-base font-bold text-gray-900 tracking-tight leading-none">Prompts de Diapositivas</h1>
                <span className="text-[10px] text-gray-500 font-medium">Buscador Inteligente de Estilos</span>
              </div>
            </div>
            {hasSearched && (
              <button 
                onClick={handleClear}
                className="text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 px-2.5 py-1 rounded-full transition-colors active:scale-95 touch-manipulation min-h-[32px] flex items-center"
              >
                Limpiar
              </button>
            )}
          </div>

          {/* Formulario de Búsqueda Grande */}
          <form onSubmit={handleSearchSubmit} className="relative flex gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ej: diapositiva seria de trading, con datos..."
                className="w-full h-12 pl-10 pr-10 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all placeholder:text-gray-400 text-gray-900"
              />
              <Search className="absolute left-3 top-3.5 text-gray-400" size={18} />
              
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-2.5 w-7 h-7 flex items-center justify-center text-gray-400 hover:text-gray-600 bg-gray-200/50 hover:bg-gray-200 rounded-full"
                >
                  <X size={14} />
                </button>
              )}
            </div>
            
            <button
              type="submit"
              disabled={!searchQuery.trim() || isLoading}
              className="h-12 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white rounded-xl flex items-center justify-center font-medium shadow-sm active:scale-95 transition-all touch-manipulation min-w-[54px]"
            >
              <Search size={20} />
            </button>
          </form>

          {/* Fila Horizontal de Categorías (Chips) */}
          <div className="mt-3">
            <p className="text-[11px] text-gray-500 font-semibold mb-1 px-1 uppercase tracking-wider">Explorar por categoría:</p>
            <div className="flex gap-1.5 overflow-x-auto pb-1.5 scrollbar-none snap-x touch-pan-x">
              {CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryClick(cat)}
                    className={`snap-center px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border touch-manipulation min-h-[36px] flex items-center ${
                      isSelected
                        ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                        : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50 active:bg-gray-100"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </header>

      {/* ÁREA DE CONTENIDO */}
      <main className="flex-1 max-w-xl w-full mx-auto px-4 py-4">
        
        {/* PANTALLA DE BIENVENIDA (Antes de buscar o filtrar) */}
        <AnimatePresence mode="wait">
          {!hasSearched && !isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-5"
            >
              {/* Card Introductoria */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100/50 p-5 rounded-2xl shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-md">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-gray-900 leading-tight">¿Qué estilo tiene tu diapositiva?</h2>
                    <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                      Describe de qué trata tu presentación o qué vibra buscas (serio, juvenil, tecnológico, deportivo, etc.) y nuestro motor inteligente con <strong>Gemini</strong> seleccionará los mejores estilos gráficos de nuestra biblioteca.
                    </p>
                  </div>
                </div>
                
                {/* Indicación rápida */}
                <div className="mt-4 pt-3 border-t border-blue-100 flex items-center gap-2 text-[11px] text-blue-700 font-medium">
                  <Smartphone size={14} />
                  <span>Optimizado para copiar y pegar en NotebookLM o Gemini.</span>
                </div>
              </div>

              {/* Sugerencias Rápidas */}
              <div>
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 px-1 flex items-center gap-1.5">
                  <TrendingUp size={12} className="text-blue-600" />
                  Prueba un ejemplo rápido:
                </h3>
                <div className="space-y-2">
                  {EXAMPLES.map((ex, index) => (
                    <button
                      key={index}
                      onClick={() => executeSearch(ex.query)}
                      className="w-full text-left p-3 bg-white hover:bg-gray-50 border border-gray-100 hover:border-gray-200 rounded-xl transition-all shadow-sm active:scale-[0.99] touch-manipulation flex items-center justify-between"
                    >
                      <div className="flex flex-col pr-4">
                        <span className="text-xs font-bold text-gray-800">{ex.label}</span>
                        <span className="text-[11px] text-gray-500 truncate max-w-[280px] mt-0.5">"{ex.query}"</span>
                      </div>
                      <ArrowRight size={14} className="text-gray-400 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Listado Completo / Exploración Inicial */}
              <div>
                <div className="flex items-center justify-between mb-2 px-1">
                  <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
                    <BookOpen size={13} className="text-blue-600" />
                    Biblioteca Completa de Estilos ({STYLES_DATABASE.length})
                  </h3>
                </div>
                
                <div className="grid grid-cols-1 gap-3">
                  {STYLES_DATABASE.map((style) => {
                    const colors = getCategoryStyles(style.categoria);
                    return (
                      <div 
                        key={style.id}
                        className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm hover:border-gray-200 transition-all"
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${colors.bg} ${colors.text}`}>
                            {style.categoria}
                          </span>
                        </div>
                        <h4 className="text-xs font-bold text-gray-800 leading-snug mb-1">{style.nombre}</h4>
                        <p className="text-[11px] text-gray-500 line-clamp-2 leading-normal">
                          {style.prompt_completo.split("\n").find(line => line.length > 30) || "Estilo gráfico para diapositivas."}
                        </p>
                        <button
                          onClick={() => {
                            setSearchQuery(style.nombre);
                            setResults([{ style, razon: "Estilo seleccionado directamente desde la biblioteca." }]);
                            setHasSearched(true);
                          }}
                          className="mt-2.5 text-[11px] text-blue-600 font-semibold flex items-center gap-1 hover:underline active:opacity-75"
                        >
                          Ver prompt completo <ArrowRight size={10} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

            </motion.div>
          )}

          {/* CARGANDO CON TEXTOS DINÁMICOS */}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="py-12 flex flex-col items-center justify-center space-y-4 text-center"
            >
              <div className="relative w-14 h-14">
                <div className="absolute inset-0 rounded-full border-4 border-blue-100"></div>
                <div className="absolute inset-0 rounded-full border-4 border-t-blue-600 animate-spin"></div>
                <Sparkles size={18} className="absolute inset-0 m-auto text-blue-600 animate-pulse" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold text-gray-800 animate-pulse">
                  {loadingMessages[loadingStep]}
                </p>
                <p className="text-xs text-gray-400">Esto suele tomar entre 1 y 2 segundos</p>
              </div>
            </motion.div>
          )}

          {/* MENSAJE DE ERROR AMIGABLE */}
          {error && (
            <div className="mb-4 bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-start gap-2.5 text-amber-900">
              <AlertCircle size={16} className="text-amber-600 shrink-0 mt-0.5" />
              <p className="text-xs leading-normal">{error}</p>
            </div>
          )}

          {/* RESULTADOS DE LA BÚSQUEDA / FILTRADO */}
          {hasSearched && !isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              {/* Información sobre el origen del resultado */}
              <div className="flex items-center justify-between px-1 text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <Compass size={13} className="text-blue-600" />
                  <span>Encontrado <strong>{results.length}</strong> {results.length === 1 ? "estilo" : "estilos"}</span>
                </span>
                
                {selectedCategory && (
                  <span className="bg-gray-100 text-gray-700 px-2.5 py-0.5 rounded-full font-medium text-[11px]">
                    Filtro: {selectedCategory}
                  </span>
                )}
              </div>

              {/* Tarjetas de Resultados */}
              {results.length === 0 ? (
                <div className="bg-white border border-gray-100 p-8 rounded-2xl text-center shadow-sm space-y-3">
                  <AlertCircle className="mx-auto text-gray-400" size={32} />
                  <div>
                    <p className="text-sm font-bold text-gray-800">No se encontraron estilos adecuados</p>
                    <p className="text-xs text-gray-500 mt-1">Intenta con otros términos o explora directamente las categorías.</p>
                  </div>
                  <button
                    onClick={handleClear}
                    className="mt-2 text-xs font-bold text-blue-600 hover:underline min-h-[44px] px-4 rounded-xl"
                  >
                    Ver catálogo completo
                  </button>
                </div>
              ) : (
                results.map((item, index) => {
                  const styleColors = getCategoryStyles(item.style.categoria);
                  const isCopied = copiedId === item.style.id;

                  return (
                    <motion.div
                      key={item.style.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0, transition: { delay: index * 0.1 } }}
                      className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm relative"
                    >
                      {/* Cabecera de la Tarjeta */}
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${styleColors.bg} ${styleColors.text}`}>
                          {item.style.categoria}
                        </span>
                        
                        <span className="text-[10px] font-bold text-gray-400">
                          RECOMENDACIÓN #{index + 1}
                        </span>
                      </div>

                      {/* Nombre del Estilo */}
                      <h3 className="text-sm font-bold text-gray-900 leading-snug mb-2">
                        {item.style.nombre}
                      </h3>

                      {/* Explicación en Español */}
                      {item.razon && (
                        <div className="bg-amber-50/70 border-l-3 border-amber-400 p-2.5 rounded-r-lg mb-3">
                          <div className="flex items-start gap-1 text-[11px] text-amber-900 leading-normal">
                            <CornerDownRight size={12} className="text-amber-500 shrink-0 mt-0.5 mr-1" />
                            <span>{item.razon}</span>
                          </div>
                        </div>
                      )}

                      {/* Caja de Código para el Prompt */}
                      <div className="mt-3 bg-gray-900 rounded-xl overflow-hidden shadow-inner border border-gray-800">
                        {/* Pestaña / Encabezado de código */}
                        <div className="bg-gray-800/80 px-3 py-2 flex items-center justify-between border-b border-gray-800">
                          <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-mono">
                            <Code size={11} className="text-blue-400" />
                            <span>prompt_completo.txt</span>
                          </div>
                          
                          {/* Botón Copiar Rápido en cabecera */}
                          <button
                            type="button"
                            onClick={() => handleCopy(item.style.id, item.style.prompt_completo)}
                            className="text-[10px] font-bold text-gray-300 hover:text-white flex items-center gap-1 transition-all"
                          >
                            {isCopied ? (
                              <>
                                <Check size={11} className="text-green-400" />
                                <span className="text-green-400 font-medium">¡Copiado!</span>
                              </>
                            ) : (
                              <>
                                <Copy size={11} />
                                <span>Copiar</span>
                              </>
                            )}
                          </button>
                        </div>

                        {/* Bloque de Código Monoespaciado */}
                        <div className="p-3 max-h-48 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700">
                          <pre className="text-[10px] text-gray-200 font-mono whitespace-pre-wrap leading-relaxed select-all">
                            {item.style.prompt_completo}
                          </pre>
                        </div>
                      </div>

                      {/* Botón Principal Grande para Copiar Prompt (Acción Mobile Principal) */}
                      <div className="mt-3 flex items-center justify-between gap-4">
                        <span className="text-[10px] text-gray-400 block shrink-0">
                          Fuente: {item.style.fuente}
                        </span>
                        
                        <button
                          type="button"
                          onClick={() => handleCopy(item.style.id, item.style.prompt_completo)}
                          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold transition-all shadow-sm select-none touch-manipulation min-h-[44px] ${
                            isCopied
                              ? "bg-green-600 text-white"
                              : "bg-blue-600 hover:bg-blue-700 text-white active:scale-95"
                          }`}
                        >
                          {isCopied ? (
                            <>
                              <Check size={14} className="animate-bounce" />
                              <span>¡PROMPT COPIADO CON ÉXITO!</span>
                            </>
                          ) : (
                            <>
                              <Copy size={14} />
                              <span>COPIAR PROMPT DE ESTILO</span>
                            </>
                          )}
                        </button>
                      </div>

                    </motion.div>
                  );
                })
              )}
              
              {/* Botón de volver */}
              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center gap-1.5 text-xs text-blue-600 font-semibold hover:underline bg-blue-50 py-2.5 px-4 rounded-xl active:scale-95 transition-all min-h-[44px]"
                >
                  <ArrowRight size={12} className="rotate-180" />
                  <span>Volver a la biblioteca principal</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t border-gray-100 py-4 px-4 mt-8">
        <div className="max-w-xl mx-auto text-center space-y-1">
          <p className="text-[10px] text-gray-400 font-medium">
            Estilos recopilados de <a href="https://github.com/serenakeyitan/awesome-notebookLM-prompts" target="_blank" rel="noreferrer" className="text-blue-500 hover:underline">github.com/serenakeyitan/awesome-notebookLM-prompts</a> (CC BY 4.0)
          </p>
          <p className="text-[9px] text-gray-400">
            © {new Date().getFullYear()} • Buscador de Estilos de Diapositivas Inteligente
          </p>
        </div>
      </footer>

    </div>
  );
}
