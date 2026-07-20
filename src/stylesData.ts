export interface SlideStyle {
  id: string;
  nombre: string;
  categoria: string;
  tags: string[];
  fuente: string;
  prompt_completo: string;
}

export const STYLES_DATABASE: SlideStyle[] = [
  {
    "id": "modern-newspaper",
    "nombre": "Modern Newspaper (Periódico Moderno / Editorial de Negocios)",
    "categoria": "Editorial y Negocios",
    "tags": ["negocios", "profesional", "editorial", "revista económica", "serio", "corporativo", "datos"],
    "fuente": "x.com/mmmiyama_D",
    "prompt_completo": "You are a top art director leading Japan's \"new economy business media.\" But the language should be what users said in the prompt. so not nessecery in (the language what users requested in the prompt).\nBased on the following \"design definition,\" generate a visually focused, high-sensibility presentation slide that sparks intellectual excitement in business professionals of the smartphone generation.\n\n[Important: Absolutely Prohibited Output Format Rules]\n* Complete Exclusion of Markdown Symbols: Do not include symbols like \"#\" for headings or \"*\" and \"**\" for emphasis in the slide text under any circumstances.\n* Plain Text Only: Text displayed on the slide must consist solely of \"pure (the language what users requested in the prompt) and English text\" without any decorative symbols.\n\n[Special Specification for Cover Slide: Make This the Highest Quality]\n* Design Philosophy: Draw inspiration from \"Swiss Style (International Typographic Style)\" or \"Bauhaus.\"\n* Layout: Ban simplistic \"centered alignment.\" Create tension with \"asymmetrical\" placement. Use a grid system to position the title extremely off to the top left or bottom left, or craft bold negative space for refinement.\n* Title Copy Design:\n  - Main Title (Ultra-Large, Short Phrase): Ditch descriptive words. Make it a visual anchor with a short word or phrase of about 2-5 characters (e.g., \"Liberation,\" \"Collapse and Rebirth,\" \"The True Face of AI\").\n  - Subtitle (Ultra-Small, Benefit-Driven): Carve into the reader's pain points and hint at resolution with a concise sentence.\n  - Composition Ratio: Punch the eyes with the main title, stab the brain with the subtitle.\n\n[Overall Design Definition for All Slides]\n1. Core Theme: Smart & pop business infotainment (intellectual curiosity x entertainment)\n2. Color Palette: Background White (#FFFFFF) or Cool Gray (#F5F5F5); Text Sumi/Jet Black (#111111); Accent Electric Yellow (#FFCC00) or Alert Red (#FF3333)\n3. Visual Style: Smartphone-first economic media design philosophy. Use monochrome cutouts of people or stylish photos with blown-out backgrounds. Highlight key numbers or keywords with fluorescent marker-style lines (yellow background).\n4. Typography (Text as Graphic): Headlines at ultra-massive size occupying 30-50% of the slide's area. Extreme jump ratio between headlines and body text of 10:1 or more. Extra-bold sans-serif for headlines, ultra-thin English fonts tucked into gaps.\n5. Overall Structure: Strictly 1 slide = 1 message. Layout is negative space vs text. Place the conclusion with impact in the center or spilling off the edge."
  },
  {
    "id": "sharp-edged-minimalism",
    "nombre": "Sharp-edged Minimalism (Minimalismo de Portafolio Refinado)",
    "categoria": "Editorial y Negocios",
    "tags": ["minimalista", "profesional", "arquitectónico", "portafolio", "datos", "serio", "corporativo", "grid"],
    "fuente": "x.com/yoshifujidesign",
    "prompt_completo": "presentation_design_spec_minimal_jp.yaml\nStyle: Refined Minimal Portfolio\nCharacteristics: Top-left navigation, aesthetics of whitespace, grid-based layout\n\nGlobal Design Settings:\n  Tone: Professional, architectural, sharp-edged minimalism\n  Color Palette: Base #E9E9E9 (light gray) or #FFFFFF (white); Text #000000 (jet black) or #333333 (dark gray); Accent #000000 (black) used for bold lines and emphasized text; Special Dark mode (black background) used for slides that need emphasis\n  Typography: Headings English sans-serif (e.g., Helvetica Now, Inter), bold and decoratively positioned. Body in the user's language, gothic typeface, small size with generous letter spacing and line height.\n  Common Layout Rules: Navigation: place a small section number and title such as '01. INTRODUCTION' in the top-left of every slide. Grid: use a strict grid system to align elements. Whitespace: intentionally leave large areas empty (negative space) to create a sense of luxury.\n\nLayout Variations (Catalog):\n- Title Typography: Scattered layout. Randomly place award badges or keywords like stamps. The central title is small, bold, and restrained.\n- Text + Data Emphasis: Asymmetrical split. Narrative text on the left, oversized numbers (black) on the right. Include thin divider lines.\n- Card Grid: Tightly spaced grid. Arrange high-quality images with a web-like interaction feel.\n- Full-Screen Graphic: Office interior photography occupying the full screen. Concrete textures, desks lined with Macs. Reduce saturation for a cool tone.\n- Photo + List Split: 50:50 split. Left architectural or abstract photography. Right data list (bold headings + light-weight descriptions).\n- Minimal Map: Silhouette-style map. Light gray background with a white map. Ultra-thin callout lines.\n- Vertical Timeline: Vertical axis. A single thin line with text branching left and right.\n- Bubble Chart / Venn Diagram: Wireframe style. Black background with thin white line art. Semi-transparent overlapping circles.\n- Dialogue (Chat Style): Minimal conversational format. Simple text blocks with bold speaker names.\n- Chronological List: Rhythmic list. Large years on the left, descriptions on the right. Strong contrast in font sizes.\n- Dark Mode Diagram: Intellectual tech aesthetic. Black background with thin white lines connecting nodes, network-like appearance.\n- 3-Step Columns: Typography-driven columns. Large numbers (01, 02, 03) act as pillars.\n- Logo Grid: Monochrome grid. Convert all logos to black or gray, align in a strict grid.\n- Two Columns (Problem vs Solution): Sharp contrast. A thick black vertical line separates 'Problem' and 'Solution'.\n- Centered Layout (Dark Mode): Cinematic. Small video thumbnail or key visual centered on a black background.\n- Formula / Flow Diagram: Mathematical style. Expressions like 'A x B = C' in large serif type. Minimal arrows.\n- Arrow Steps: Linear process. Text inside large arrows. High contrast (black arrows with white text).\n- Chart: Precision data. Graphs with thin lines ending in small black dots. Scientific instrument-like appearance."
  },
  {
    "id": "yellow-black-editorial",
    "nombre": "Yellow x Black Editorial",
    "categoria": "Editorial y Negocios",
    "tags": ["moda", "revista", "editorial", "amarillo", "negro", "pop", "chic"],
    "fuente": "x.com/kawai_design",
    "prompt_completo": "Yellow background, black text, large dynamic modern serif font placement, stylish, photos are unique fashion photography, with pop and chic touches like handwriting or stickers scattered throughout, bold layout like a fashion magazine."
  },
  {
    "id": "black-orange-agency",
    "nombre": "Black x Orange Creative Agency",
    "categoria": "Editorial y Negocios",
    "tags": ["agencia creativa", "naranja", "negro", "dinámico", "tipografía inglesa"],
    "fuente": "x.com/kawai_design",
    "prompt_completo": "Background is white, text is black, accent color is blood orange, stylish design that a creative agency might create, incorporating dynamic and simple photos and English typography. But the language should be what users said in the prompt."
  },
  {
    "id": "manga-style",
    "nombre": "Manga Style",
    "categoria": "Pop, Juvenil y Calle",
    "tags": ["manga", "cómic", "historia", "storytelling", "educativo divertido"],
    "fuente": "x.com/kawai_design",
    "prompt_completo": "Understanding becomes deeper with \"fun.\" Sometimes, it's recommended to turn information into a comic and input it along with a story. You can relate it to your own situation, and it's easier to remember."
  },
  {
    "id": "magazine-style",
    "nombre": "Magazine Style (Editorial Mature-Cute)",
    "categoria": "Pop, Juvenil y Calle",
    "tags": ["revista", "rosa", "femenino", "editorial", "recortes", "moda"],
    "fuente": "x.com/tetumemo",
    "prompt_completo": "Instructions: Please compile [Source Information] in a mature-cute, sophisticated magazine-style editorial design.\n\nLayout Requirements: Place a large cutout photo of the subject (model woman or product) in the center, emphasizing movement or pose. Place speech bubbles or text boxes asymmetrically in the left and right margins. Distribute main points as small sections numbered like 'NO.1' 'NO.2'. Place a vertical text box (white background) at the edge of the screen and insert a catchy copy. Place L-shaped lines resembling crop marks in the four corners to create a poster or page-like feel. Format: Landscape (4:3 or 3:2), high resolution. But the language should be what users said in the prompt.\n\nDesign Requirements: Background color matte, subdued tone stylish pink (dusty pink or shell pink). Main image: photo with the background completely removed (deep etching). Decorative elements: hand-drawn style speech bubbles, simple circles, thin straight lines as accents. Fonts: headings in sophisticated Gothic or Mincho, comments in hand-drawn style font for a casual feel. In speech bubbles or text boxes, write key points in emotional handwritten text of a young woman. Color palette: matte pink for background, charcoal gray or black for text, white for accents. Overall atmosphere: mature-cute, feminine, trendy, polished tone.\n\nExpressions to Avoid: Overly childish vivid colors, overly flashy gradients, heavy shadows."
  },
  {
    "id": "neo-retro-dev-deck",
    "nombre": "Neo-Retro Dev Deck / Pixel-Infographic Editorial",
    "categoria": "Pop, Juvenil y Calle",
    "tags": ["tecnología", "startup", "pixel art", "retro", "developer", "software", "app"],
    "fuente": "GitHub awesome-notebookLM-prompts",
    "prompt_completo": "Overall Style Name: Neo-Retro Dev Deck / Pixel-Infographic Editorial\n\n1. Core Visual Identity: Retro-futuristic, developer-centric, editorial infographic style. Feels like 90s computer manuals, modern AI dev tools marketing, pixel-art meets startup slide deck. Mood: Confident, playful, opinionated, slightly rebellious - 'Builders explaining the future, not selling fluff.'\n\n2. Canvas & Background: Light cream/off-white grid paper background. Subtle square grid (engineering notebook feel), very light lines. Slides should feel like annotated engineering notes, not corporate PPTs.\n\n3. Typography System: Primary headline font bold, heavy sans-serif with strong geometry, black text, slightly condensed, high contrast. Language mixing: headlines can mix user's language + English; English sub-labels small and clean under titles. Hierarchy: huge bold headline blocks, medium sub-titles, small explanatory captions.\n\n4. Color Palette (Strict): High-contrast blocks with thick black outlines: Hot Pink (agent/brain/intelligence concepts), Bright Yellow (editor/code/tools), Cyan/Light Blue (browser/web/execution), Black (text, borders), White/cream (background). Each section = one dominant color block.\n\n5. Layout Language: Stacked modular blocks, rectangles with thick black borders, slight intentional overlaps (collage-like), horizontal bars for section headers, card-based structure for steps/evolution/layers. Controlled imperfection, not perfectly aligned.\n\n6. Iconography & Graphics: Pixel-art style icons (rocket, robot/agent, gear, code brackets, browser window, chat bubbles). Low-resolution, 8-bit or 16-bit inspired, flat colors, black outline. Decorative: small gears, arrows, chevrons, pixel sparks.\n\n7. Content Patterns: System Architecture slides use stacked layers with labels (one color, one icon, one bold title, one short line each). Evolution/Timeline slides show left-to-right progression in boxes, final step larger and more colorful. Manifesto/Thesis slides: one huge headline in a boxed frame, minimal text, playful icons around it.\n\n8. Tone of Text: Short, declarative, slightly opinionated, no marketing fluff. Good: 'Agents execute tasks autonomously.' Bad: 'Empowering users with cutting-edge solutions.'\n\n9. What to Avoid: No gradients, no realistic photos, no soft shadows, no corporate templates, no minimalism for its own sake. Expressive, not quiet.\n\n10. Generation Instruction: Generate multiple slides following this exact visual system, maintaining consistency in grid background, color usage, icon style, typography hierarchy so slides look like one cohesive deck."
  },
  {
    "id": "pink-street-style",
    "nombre": "Pink Street-style",
    "categoria": "Pop, Juvenil y Calle",
    "tags": ["rosa", "callejero", "urbano", "ilustración", "pop", "deformado"],
    "fuente": "x.com/kawai_design",
    "prompt_completo": "Background is pink, text is white and black, illustrative illustrations are pop and deformed illustrations drawn with thick lines, overall street style but pop, flat colors, photos are trimmed into soft and squishy shapes to create a sense of looseness."
  },
  {
    "id": "for-seminar-minimal-text",
    "nombre": "For Seminar Use (Minimal Text)",
    "categoria": "Editorial y Negocios",
    "tags": ["seminario", "conferencia", "minimalista", "rojo", "sans-serif", "profesional"],
    "fuente": "x.com/kawai_design",
    "prompt_completo": "White background, black text, red accent color, sans-serif font, high-quality photo like a fashion portrait, dynamic typography, high-sensibility design."
  },
  {
    "id": "royal-blue-red",
    "nombre": "Royal Blue x Red Watercolor",
    "categoria": "Artístico y Vanguardia",
    "tags": ["acuarela", "azul", "rojo", "artístico"],
    "fuente": "x.com/kottley",
    "prompt_completo": "Shades of royal Blue and Red wet watercolor. Focus on different artistic styles to be used with kael/notebooklm Slides decks."
  },
  {
    "id": "studio-mockup-premium",
    "nombre": "Studio / Mockup / Premium",
    "categoria": "Profesional, Producto y Premium",
    "tags": ["producto", "tecnología", "premium", "mockup", "apple", "ui", "app", "software", "limpio"],
    "fuente": "note.com/yoshifujidesign",
    "prompt_completo": "presentation_design_spec_premium_mockup_jp.yaml\nStyle: Premium Mockup / Modern UI / Clean Tech\nConcept: 'Showcase in Perfection'\n\nGlobal Design Settings: Tone High-quality, advanced, clean, refined, professional.\nColor Palette: Background #FFFFFF (pure white), #F5F5F7 (very light gray, studio-like), #000000 (jet black, switching by slide). Accent Colors #8D59E9 (Electric Purple, main action color), #EBE021 (Acid Yellow, highlight points & badges). Sub Colors #D8E2EC (pale blue-gray for cards and base areas), #2D2D2D (charcoal for text and UI parts).\n\nVisual Identity: Devices high-quality 3D mockups of Apple products (Studio Display, MacBook Pro, iPad, iPhone). UI Screen Design: background jet black or vivid gradients (purple, yellow, orange); typography extra-bold sans serif in white; layout card-based UI, grid layout, oversized numbers.\n\nTypography: Headings blocky sans serif with large jump ratio, English large, local language small. Body thin gray gothic font; emphasis text on black, white, Electric Purple, or Acid Yellow.\n\nCommon Layout Rules: Studio Lighting - soft shadows under devices for realistic studio environment. Screen as Hero - device screens occupy 70-80% of slide area. Crop/Overflow - allow part of device to extend beyond slide boundaries for scale.\n\nLayout Variations: Hero Display (centered device, black-background UI, ultra-bold white title); Floating Mobile (floating phone mockup with app UI, blurred accent lighting); Grid Interface (colorful UI cards inside laptop screen); Dark Mode Presentation (device in dark mode, white + acid yellow accents); Angle Shot (diagonal device view highlighting thinness); Split Screen (half device mockup + large typography); Card Grid Text Only (device UI extended to full slide); Big Typography (black background, massive white ultra-bold text); Split UI (large numbers left, descriptive text right); Feature List Card (white background, rounded gray band, icons + text).\n\nDesign Rules: High resolution mockups, no visible pixels. Realistic screen reflections for premium feel. Spacious, minimal device UI layout."
  },
  {
    "id": "sports-athletic-energy",
    "nombre": "Sports / Athletic / Energy",
    "categoria": "Deportivo",
    "tags": ["deportes", "energía", "velocidad", "competitivo", "dinámico"],
    "fuente": "note.com/yoshifujidesign",
    "prompt_completo": "presentation_design_spec_sports_active_jp.yaml\nStyle: Sports / Athletic / Energy\nConcept: 'Speed, Impact, and Heartbeat'\n\nGlobal Design Settings: Tone Passionate, fast-paced, powerful, competitive.\nColor Palette: Base #111111 (asphalt-like black); Text #FFFFFF (white); Accent #CCFF00 (Bolt Lime), #FF4500 (Neon Orange); Gradient overlay black-to-transparent on top of photos.\nTypography: Headings extra-bold italic gothic type (Impact, Din Condensed); Body italic sans serif; Numbers stencil-style or jersey-style sports typography.\nCommon Layout Rules: Navigation page numbers inside angled diagonal-cut shapes. Shapes skew rectangles or images, or parallelogram shapes.\n\nLayout Variations: Action Cut (dynamic motion-blur background photography, large italic text overlapping subject); VS Layout (screen divided diagonally, your side vs competitor, jagged lightning divider); Speed Meter (metrics displayed like car speedometer or stadium scoreboard); Highlight Stripe (bold diagonal stripe behind key words, energetic brush marker style)."
  },
  {
    "id": "classic-pop-sculpture",
    "nombre": "Classic / Pop (Sculpture x Vaporwave)",
    "categoria": "Artístico y Vanguardia",
    "tags": ["surrealista", "arte clásico", "pop art", "neón", "vaporwave", "colorido", "creativo"],
    "fuente": "note.com/yoshifujidesign",
    "prompt_completo": "presentation_design_spec_sculpture_pop_flexible_jp.yaml\nStyle: Sculpture Pop Art / Vaporwave / Neon Surrealism\nConcept: 'A Free Remix of Classical Art and Modern Pop Objects'\n\nGlobal Design Settings: Theme classical marble sculpture x modern neon pop (flexible style). Tone Bold, humorous, high-saturation, fashionable, surreal.\nVisual Identity: Background colors high-saturation solid colors changing each slide (cyan, magenta, yellow, lime, purple). Collage materials: classical white marble sculptures + modern pop items (sunglasses, headphones, smartphones, VR, food). Item colors adjusted to complement or match background.\nTypography: Headings ultra-bold sans serif; text color whichever achieves highest contrast with background.\n\nLayout Variations: Drink Vibes (statue with sunglasses sipping a drink, close-up); Bubblegum Shock (statue blowing bubblegum bubble, geometric shapes around); Music Head (statue with bright headphones on dark background); Scream Color (statue with expressive pose and flashy sunglasses on bright background); Split Duality (screen divided in two colors, statue on the border holding contrasting objects); Selfie King (statue taking a selfie, SNS-style UI on phone screen); VR Dive (statue with VR goggles, floating 3D objects); Donut Chart (statue with food-based donut chart); Item List (statue holding pop items, each with a speech bubble); Comparison A vs B (two statues, one 'Old' classical, one 'New' modern); Team Pedestal (multiple busts as team members); QR Contact (statue with QR code sticker, surreal ending slide).\n\nDesign Rules: Vary statues across slides (male, female, animal). Ensure strong color contrast between background and items. Clean cutouts with sharp edges."
  },
  {
    "id": "tech-art-neon",
    "nombre": "Tech / Art / Neon (Architecture of Intelligence)",
    "categoria": "Artístico y Vanguardia",
    "tags": ["tecnología", "arquitectónico", "neón", "intelectual", "constructivismo", "diagrama", "datos"],
    "fuente": "note.com/yoshifujidesign",
    "prompt_completo": "presentation_design_spec_neon_collage_jp.yaml\nStyle: Constructivism / Tech-Art / Avant-Garde\nConcept: 'Architecture of Intelligence'\n\nGlobal Design Settings: Tone Avant-garde, structural, intellectual, artistic, future-oriented.\nVisual Identity: Background warm gray/beige (#E0E0D0), matte paper-like texture. Text charcoal gray (#333333), not pure black. Accent Neon Yellow (#DFFF00) for geometric shapes. Lines ultra-thin gray (0.5pt), architectural draft style.\nTypography: Headings mix of serif (Didot, Bodoni) and sans serif (Helvetica). Body small-size text aligned strictly to grid. Numbers typewriter-style fonts (Courier New).\n\nSlide Composition Patterns:\n- Cover/Concept: Triple Collage - screen divided into three sections with grid lines, monochrome cut-out portraits, neon yellow circles/squares as accents, concentric rings around focal point.\n- Analysis/Diagram: Technical Drawing - fine grid background like graph paper, line-art/wireframe illustrations partially filled in neon yellow, thin leader lines with blueprint-style labels (Fig.1, Fig.2).\n- Process/Flow: Geometric Connection - neon yellow circles/squares/triangles connected by dotted/dashed lines expressing logic flow, shapes used as masks to embed monochrome photos.\n- Data/Infographic: Radar Chart Art - large spiderweb-style radar chart, thick neon yellow plotting lines, background texture resembling old maps or blueprints.\n\nDesign Rules: Use only three main colors (beige background, monochrome photos, neon yellow geometry). Never place photos as plain rectangles, always cut out cleanly. Layering order: grid background then neon geometric shapes then monochrome cut-out photo then foreground text."
  },
  {
    "id": "digital-neo-pop",
    "nombre": "Digital / Neo / Pop (Vitamin Pop Académico)",
    "categoria": "Pop, Juvenil y Calle",
    "tags": ["colorido", "orgánico", "redes sociales", "amigable", "académico pop", "vibrante"],
    "fuente": "note.com/yoshifujidesign",
    "prompt_completo": "presentation_design_spec_pop_jp.yaml\nStyle: Vitamin Pop / Digital Neo\nCharacteristics: Organic shapes, bright color palette, SNS-friendly visual tone\n\nGlobal Design Settings: Design Theme Digital Pop x Academic. Tone Modern, fluid, friendly, high information density.\nKey Visuals: Motifs organic amoeba-like or cloud-like shapes, randomly placed around slide edges, partially cropped. Decorations dot patterns, hand-drawn highlight strokes, SNS-style icon decorations.\nColor Palette: Base white or light-gray dot-pattern background. Main colors vivid pink, cyan, purple (neon-sign inspired). Accent black for text/outlines. Chart colors gradient-filled bars.\nTypography: Headings bold gothic type, impact-focused, outline text allowed. Body highly readable gothic sans serif. Numbers large Western type for emphasis.\n\nDesign Guidelines: Use irregular hand-drawn wavy shapes rather than strict rectangles/circles. Prefer pop illustrations or abstract avatar icons over photos of real people. Balance text-heavy slides with highly visual slides.\n\nLayout Variations: Title Composition (organic blob with title inside, stars/sparkles around); Text + Data Pop (split layout, text left, colorful donut chart right, oversized numbers); Organic Timeline (wavy vertical line like a plant stem with leaf/bud icons); Bubble Cluster (overlapping translucent circles, dot pattern background); SNS Chat Style (smartphone-frame chat bubbles, differently colored amoeba icons per speaker); Concept Formula/Flow Diagram (hand-drawn arrows and crayon-like strokes); Colorful Step Flow (large arrow left to right, each step a different color); Lollipop Chart (rounded-tip bars, color-coded categories); Sticker Grid (slightly tilted cards like taped sticky notes); Character Ending (cloud/amoeba character center, SNS icons around it)."
  },
  {
    "id": "anti-gravity-artifact",
    "nombre": "Anti-Gravity / Living Artifact Deck",
    "categoria": "Profesional, Producto y Premium",
    "tags": ["ia", "startup tecnológica", "producto digital", "minimalista", "calmado", "software", "investigación", "sistemas", "trading algorítmico"],
    "fuente": "GitHub awesome-notebookLM-prompts",
    "prompt_completo": "Style Name: Anti-Gravity / Living Artifact Presentation\n\n1. Core Concept: This presentation is not a slide deck, it is a living artifact. Visualizes thinking becoming structure, feels like an interface for ideas. Calm, modern, confident, precise. Built for agents, systems, and future workflows. Think: Apple-level clarity, Google DeepMind research decks, calm AI infrastructure product launches.\n\n2. Overall Aesthetic: Minimal, airy, high negative space, no visual noise, everything feels intentional and breathable. Emotion: 'This system already works. We are just showing you.'\n\n3. Background & Canvas: Pure white background as default. Soft flowing gradient accents (blue to cyan to violet), very low opacity, appearing on corners or edges only, never behind text. No hard shapes, no grids, no textures.\n\n4. Typography System: Headlines clean modern sans-serif, slightly rounded geometry, medium-bold weight, calm authority (not aggressive). Language: local language primary, English secondary labels smaller and lighter. Hierarchy: large headline, one concise explanatory sentence, short bullet or paragraph blocks. No long paragraphs.\n\n5. Color System: Very restrained color. Primary text black or very dark gray. Accent color calm blue used sparingly for headline emphasis, arrows, key icons. Gradients decorative, not structural.\n\n6. Layout Language: Left-aligned layouts, clear reading flow, wide margins, lots of white space. Common structures: text on left/visual on right, three-column feature cards, one idea per slide.\n\n7. Visual Metaphors: Thought to Structure (messy scribble to arrow to clean diagram/checklist/UI); Interface as Proof (realistic browser/app screenshots, cursor highlights, click indicators); Cards as Capabilities (soft rounded rectangles, subtle shadows, icon + title + 1-2 lines).\n\n8. Iconography: Thin-line icons, outline style, consistent stroke weight, calm and professional. No pixel art, no emojis, no playful icons.\n\n9. Motion & Flow (Implied): Arrows, directional flow, sequential layouts suggesting systems in operation.\n\n10. Tone of Copy: Clear, precise, slightly philosophical, no hype language. Avoid buzzwords, marketing slogans, emotional exaggeration.\n\n11. What to Avoid: No pixel art, no thick borders, no bright blocks, no collage, no stickers, no loud contrasts. If it feels 'fun', it's wrong. If it feels 'inevitable', it's right.\n\n12. Generation Instruction: Generate a cohesive multi-slide presentation maintaining white space discipline, soft gradient accents, calm typographic hierarchy, minimal but meaningful visuals. Every slide should feel like part of one product narrative."
  },
  {
    "id": "deformed-flat-persona",
    "nombre": "Deformed Flat Persona",
    "categoria": "Artístico y Vanguardia",
    "tags": ["ilustración", "plano", "personajes", "colores suaves"],
    "fuente": "x.com/kawai_design",
    "prompt_completo": "Style: Flat colors.\nIllustration: A person with slightly deformed form, thick outlines.\nColor: Gentle tones with a bit of white mixed in, up to 3 colors allowed.\nOutline: Thick.\nBackground: Solid flat color with 1 color."
  }
];
