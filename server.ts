import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
import { STYLES_DATABASE } from "./src/stylesData";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header as required by guidelines
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
} else {
  console.warn("GEMINI_API_KEY is not defined in the environment. Falling back to keyword search.");
}

// Fallback search function
function fallbackMatch(description: string) {
  const cleanDesc = description.toLowerCase().trim();
  if (!cleanDesc) {
    // If empty description, return some general defaults
    return [
      {
        id: "modern-newspaper",
        razon: "Este es uno de nuestros estilos editoriales de negocios más completos y recomendados por defecto."
      },
      {
        id: "anti-gravity-artifact",
        razon: "Estilo ultra limpio y minimalista, perfecto para cualquier tipo de presentación moderna y profesional."
      },
      {
        id: "sharp-edged-minimalism",
        razon: "Un estilo sofisticado y arquitectónico ideal si buscas transmitir seriedad y claridad visual."
      }
    ];
  }

  const words = cleanDesc.split(/\s+/).filter(w => w.length > 2);
  const scored = STYLES_DATABASE.map(style => {
    let score = 0;
    
    // Exact/partial matches in name and category
    if (style.nombre.toLowerCase().includes(cleanDesc)) score += 15;
    if (style.categoria.toLowerCase().includes(cleanDesc)) score += 10;
    
    // Keyword matching
    words.forEach(word => {
      if (style.nombre.toLowerCase().includes(word)) score += 5;
      if (style.categoria.toLowerCase().includes(word)) score += 4;
      style.tags.forEach(tag => {
        if (tag.toLowerCase() === word) {
          score += 3;
        } else if (tag.toLowerCase().includes(word)) {
          score += 1.5;
        }
      });
    });
    
    return {
      id: style.id,
      score
    };
  });

  const matched = scored.filter(s => s.score > 0).sort((a, b) => b.score - a.score);
  
  if (matched.length === 0) {
    // If no keyword match, return defaults
    return [
      {
        id: "modern-newspaper",
        razon: "No se encontraron coincidencias exactas, pero este estilo editorial de negocios es ideal para la mayoría de los temas profesionales."
      },
      {
        id: "anti-gravity-artifact",
        razon: "Un diseño versátil, claro y moderno de alta gama que encaja bien en cualquier contexto."
      }
    ];
  }

  return matched.slice(0, 3).map((t, index) => {
    const style = STYLES_DATABASE.find(s => s.id === t.id);
    return {
      id: t.id,
      razon: `Seleccionado automáticamente (${index + 1}ª mejor coincidencia de palabras clave) porque contiene términos relacionados como "${style?.tags.slice(0, 3).join(", ")}".`
    };
  });
}

// API endpoint for analyzing user description and selecting the style
app.post("/api/analyze-prompt", async (req, res) => {
  const { description } = req.body;

  if (!description || typeof description !== "string") {
    return res.status(400).json({ error: "La descripción es requerida y debe ser un texto." });
  }

  // If Gemini client is not initialized, run the fallback matching immediately
  if (!ai) {
    console.log("No Gemini AI client configured. Running keyword fallback.");
    const options = fallbackMatch(description);
    return res.json({ opciones: options, method: "fallback" });
  }

  // Prepare a light catalog to save tokens and avoid confusing the model with large raw prompts
  const lightCatalog = STYLES_DATABASE.map(style => ({
    id: style.id,
    nombre: style.nombre,
    categoria: style.categoria,
    tags: style.tags
  }));

  try {
    const systemInstruction = `Eres un director de arte experto de diseño de presentaciones. Analiza la descripción del usuario sobre el tipo de diapositiva o presentación que está creando y selecciona de 1 a 3 estilos de la lista provista que mejor se adapten.

Reglas muy importantes:
1. DEBES elegir únicamente de los IDs de estilos existentes en el catálogo provisto abajo. Nunca inventes IDs de estilos nuevos.
2. Devuelve de 1 a 3 elementos ordenados de mayor a menor relevancia.
3. Para cada opción elegida, escribe una explicación breve (de 1 o 2 líneas) en ESPAÑOL indicando por qué se adapta perfectamente a su necesidad específica de forma concisa y profesional.
4. Tu respuesta debe cumplir estrictamente con el esquema JSON provisto.

Catálogo de estilos disponibles:
${JSON.stringify(lightCatalog, null, 2)}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `La descripción del usuario de la presentación que está haciendo es: "${description}"`,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            opciones: {
              type: Type.ARRAY,
              description: "Lista de 1 a 3 opciones de estilos que encajan mejor con la descripción, ordenados por relevancia.",
              items: {
                type: Type.OBJECT,
                properties: {
                  id: {
                    type: Type.STRING,
                    description: "El ID exacto de la base de datos (por ejemplo, 'modern-newspaper' o 'anti-gravity-artifact')."
                  },
                  razon: {
                    type: Type.STRING,
                    description: "Una breve explicación de 1 o 2 líneas en español de por qué este estilo es ideal para lo que describió."
                  }
                },
                required: ["id", "razon"]
              }
            }
          },
          required: ["opciones"]
        }
      }
    });

    const text = response.text?.trim() || "";
    if (!text) {
      throw new Error("Respuesta vacía del modelo Gemini");
    }

    const parsed = JSON.parse(text);
    
    // Validate that the returned IDs actually exist in our database
    if (parsed && Array.isArray(parsed.opciones)) {
      const validOptions = parsed.opciones.filter((opt: any) => 
        STYLES_DATABASE.some(style => style.id === opt.id)
      );

      if (validOptions.length > 0) {
        return res.json({ opciones: validOptions, method: "gemini" });
      }
    }

    throw new Error("Ningún ID de estilo devuelto coincide con la base de datos");

  } catch (error) {
    console.error("Error calling Gemini API, running keyword fallback:", error);
    const options = fallbackMatch(description);
    return res.json({ opciones: options, method: "fallback-error" });
  }
});

// Setup Vite Dev Server / Static files serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
