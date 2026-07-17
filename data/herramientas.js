
const herramientas = [

{
    id: 1,

    nombre: "ChatGPT",

    empresa: "OpenAI",

    descripcion: "Asistente de inteligencia artificial para escribir, programar, estudiar, analizar documentos y resolver dudas.",

    categorias: [
        "texto",
        "programacion",
        "educacion"
    ],

    etiquetas: [
        "chat",
        "ia",
        "escribir",
        "programar",
        "codigo",
        "python",
        "javascript",
        "html",
        "css",
        "java",
        "c++",
        "resumir",
        "traducir",
        "pdf",
        "word",
        "excel"
    ],

    casosDeUso: [
        "Estudiar",
        "Programar",
        "Resolver dudas",
        "Crear páginas web",
        "Resumir documentos",
        "Traducir textos",
        "Preparar oposiciones",
        "Aprender idiomas"
    ],

    precio: "Gratis / Plus",

    nota: 9.9,

    popularidad: 10,

    idiomas: [
        "Español",
        "Inglés",
        "Francés",
        "Alemán",
        "Italiano",
        "Portugués"
    ],

    lanzamiento: 2022,

    destacado: true,

    logo: "assets/logos/chatgpt.png",

    web: "https://chatgpt.com"

},,
{
    id: 2,
    nombre: "Claude",
    empresa: "Anthropic",
    descripcion: "Excelente para redactar textos, analizar documentos largos y ayudar en tareas complejas.",
    categorias: ["texto","documentos"],
    etiquetas: ["pdf","word","analizar","resumir","escribir","investigacion"],
    casosDeUso: [
        "Analizar PDFs",
        "Redactar informes",
        "Resumir documentos",
        "Escribir artículos"
    ],
    precio: "Gratis / Pro",
    nota: 9.8,
    popularidad: 9,
    idiomas: ["Español","Inglés"],
    lanzamiento: 2023,
    destacado: true,
    logo: "assets/logos/claude.png",
    web: "https://claude.ai"
},

{
    id: 3,
    nombre: "Gemini",
    empresa: "Google",
    descripcion: "IA de Google integrada con Gmail, Drive, Docs y el ecosistema Google.",
    categorias: ["texto","productividad"],
    etiquetas: ["google","gmail","drive","docs","buscar","escribir"],
    casosDeUso: [
        "Trabajar con Google",
        "Responder correos",
        "Buscar información",
        "Crear documentos"
    ],
    precio: "Gratis / Advanced",
    nota: 9.6,
    popularidad: 10,
    idiomas: ["Español","Inglés"],
    lanzamiento: 2023,
    destacado: true,
    logo: "assets/logos/gemini.png",
    web: "https://gemini.google.com"
},

{
    id: 4,
    nombre: "Perplexity",
    empresa: "Perplexity AI",
    descripcion: "Buscador inteligente con respuestas acompañadas de fuentes.",
    categorias: ["investigacion","texto"],
    etiquetas: ["buscar","internet","fuentes","investigar"],
    casosDeUso: [
        "Investigar",
        "Buscar información",
        "Encontrar fuentes"
    ],
    precio: "Gratis / Pro",
    nota: 9.7,
    popularidad: 9,
    idiomas: ["Español","Inglés"],
    lanzamiento: 2022,
    destacado: true,
    logo: "assets/logos/perplexity.png",
    web: "https://www.perplexity.ai"
},

{
    id: 5,
    nombre: "Cursor",
    empresa: "Cursor",
    descripcion: "Editor de código con IA pensado para programadores.",
    categorias: ["programacion"],
    etiquetas: ["codigo","python","javascript","html","css","vscode"],
    casosDeUso: [
        "Programar",
        "Crear webs",
        "Depurar código"
    ],
    precio: "Gratis / Pro",
    nota: 9.8,
    popularidad: 9,
    idiomas: ["Inglés"],
    lanzamiento: 2023,
    destacado: true,
    logo: "assets/logos/cursor.png",
    web: "https://cursor.com"
},

{
    id: 6,
    nombre: "GitHub Copilot",
    empresa: "GitHub",
    descripcion: "Asistente de programación integrado en Visual Studio Code.",
    categorias: ["programacion"],
    etiquetas: ["codigo","github","copilot","vscode","programar"],
    casosDeUso: [
        "Escribir código",
        "Autocompletar funciones",
        "Aprender programación"
    ],
    precio: "Pago",
    nota: 9.6,
    popularidad: 10,
    idiomas: ["Inglés"],
    lanzamiento: 2021,
    destacado: true,
    logo: "assets/logos/copilot.png",
    web: "https://github.com/features/copilot"
},

{
    id: 7,
    nombre: "Windsurf",
    empresa: "Codeium",
    descripcion: "Entorno de desarrollo con IA para crear software rápidamente.",
    categorias: ["programacion"],
    etiquetas: ["codigo","programar","editor","desarrollo"],
    casosDeUso: [
        "Programar aplicaciones",
        "Crear proyectos",
        "Desarrollo web"
    ],
    precio: "Gratis / Pro",
    nota: 9.5,
    popularidad: 8,
    idiomas: ["Inglés"],
    lanzamiento: 2024,
    destacado: true,
    logo: "assets/logos/windsurf.png",
    web: "https://windsurf.com"
},

{
    id: 8,
    nombre: "Replit AI",
    empresa: "Replit",
    descripcion: "Plataforma online para programar con ayuda de IA.",
    categorias: ["programacion"],
    etiquetas: ["codigo","python","javascript","replit"],
    casosDeUso: [
        "Aprender programación",
        "Crear proyectos",
        "Programar desde el navegador"
    ],
    precio: "Gratis / Pro",
    nota: 9.4,
    popularidad: 8,
    idiomas: ["Inglés"],
    lanzamiento: 2023,
    destacado: false,
    logo: "assets/logos/replit.png",
    web: "https://replit.com"
},

{
    id: 9,
    nombre: "Lovable",
    empresa: "Lovable",
    descripcion: "Genera aplicaciones web completas a partir de instrucciones en lenguaje natural.",
    categorias: ["programacion","productividad"],
    etiquetas: ["app","web","crear","desarrollo"],
    casosDeUso: [
        "Crear una web",
        "Crear un SaaS",
        "Desarrollar aplicaciones"
    ],
    precio: "Gratis / Pro",
    nota: 9.7,
    popularidad: 8,
    idiomas: ["Inglés"],
    lanzamiento: 2024,
    destacado: true,
    logo: "assets/logos/lovable.png",
    web: "https://lovable.dev"
},

{
    id: 10,
    nombre: "Bolt.new",
    empresa: "StackBlitz",
    descripcion: "Genera aplicaciones completas mediante IA directamente desde el navegador.",
    categorias: ["programacion"],
    etiquetas: ["web","react","javascript","app","desarrollo"],
    casosDeUso: [
        "Crear aplicaciones",
        "Crear páginas web",
        "Desarrollar proyectos"
    ],
    precio: "Gratis / Pro",
    nota: 9.7,
    popularidad: 8,
    idiomas: ["Inglés"],
    lanzamiento: 2024,
    destacado: true,
    logo: "assets/logos/bolt.png",
    web: "https://bolt.new"
},,
{
    id: 11,
    nombre: "Midjourney",
    empresa: "Midjourney",
    descripcion: "Generador de imágenes con una calidad artística excepcional.",
    categorias: ["imagenes"],
    etiquetas: ["imagenes","arte","dibujar","concept art","ilustracion","fotografia"],
    casosDeUso: [
        "Crear ilustraciones",
        "Arte conceptual",
        "Diseñar personajes",
        "Crear paisajes"
    ],
    precio: "Pago",
    nota: 9.9,
    popularidad: 10,
    idiomas: ["Inglés"],
    lanzamiento: 2022,
    destacado: true,
    logo: "assets/logos/midjourney.png",
    web: "https://www.midjourney.com"
},

{
    id: 12,
    nombre: "DALL·E",
    empresa: "OpenAI",
    descripcion: "Generador de imágenes mediante inteligencia artificial integrado en ChatGPT.",
    categorias: ["imagenes"],
    etiquetas: ["imagenes","foto","crear imagenes","arte","logo"],
    casosDeUso: [
        "Crear imágenes",
        "Diseñar logos",
        "Generar fotografías",
        "Crear ilustraciones"
    ],
    precio: "Gratis / Plus",
    nota: 9.7,
    popularidad: 10,
    idiomas: ["Español","Inglés"],
    lanzamiento: 2021,
    destacado: true,
    logo: "assets/logos/dalle.png",
    web: "https://chatgpt.com"
},

{
    id: 13,
    nombre: "Ideogram",
    empresa: "Ideogram",
    descripcion: "Especializada en crear imágenes con texto perfectamente integrado.",
    categorias: ["imagenes","diseno"],
    etiquetas: ["logos","carteles","tipografia","imagenes"],
    casosDeUso: [
        "Crear logos",
        "Diseñar carteles",
        "Miniaturas",
        "Publicidad"
    ],
    precio: "Gratis / Pro",
    nota: 9.8,
    popularidad: 9,
    idiomas: ["Inglés"],
    lanzamiento: 2023,
    destacado: true,
    logo: "assets/logos/ideogram.png",
    web: "https://ideogram.ai"
},

{
    id: 14,
    nombre: "Leonardo AI",
    empresa: "Leonardo",
    descripcion: "Generador de imágenes muy utilizado para videojuegos y diseño.",
    categorias: ["imagenes"],
    etiquetas: ["arte","videojuegos","imagenes","concept art"],
    casosDeUso: [
        "Crear personajes",
        "Diseño de videojuegos",
        "Arte conceptual"
    ],
    precio: "Gratis / Pro",
    nota: 9.6,
    popularidad: 9,
    idiomas: ["Inglés"],
    lanzamiento: 2023,
    destacado: true,
    logo: "assets/logos/leonardo.png",
    web: "https://leonardo.ai"
},

{
    id: 15,
    nombre: "FLUX.1",
    empresa: "Black Forest Labs",
    descripcion: "Modelo de generación de imágenes extremadamente realista y de alta calidad.",
    categorias: ["imagenes"],
    etiquetas: ["imagenes","realismo","fotografia","arte"],
    casosDeUso: [
        "Crear imágenes realistas",
        "Fotografía",
        "Publicidad"
    ],
    precio: "Gratis / Pro",
    nota: 9.8,
    popularidad: 9,
    idiomas: ["Inglés"],
    lanzamiento: 2024,
    destacado: true,
    logo: "assets/logos/flux.png",
    web: "https://blackforestlabs.ai"
},

{
    id: 16,
    nombre: "Adobe Firefly",
    empresa: "Adobe",
    descripcion: "IA de Adobe para generar imágenes y editar contenido creativo.",
    categorias: ["imagenes","diseno"],
    etiquetas: ["photoshop","adobe","imagen","diseno"],
    casosDeUso: [
        "Editar fotografías",
        "Diseño gráfico",
        "Crear imágenes"
    ],
    precio: "Gratis / Premium",
    nota: 9.5,
    popularidad: 9,
    idiomas: ["Español","Inglés"],
    lanzamiento: 2023,
    destacado: true,
    logo: "assets/logos/firefly.png",
    web: "https://firefly.adobe.com"
},

{
    id: 17,
    nombre: "Canva AI",
    empresa: "Canva",
    descripcion: "Herramientas de IA integradas en Canva para diseño gráfico.",
    categorias: ["imagenes","diseno","productividad"],
    etiquetas: ["canva","presentaciones","logos","imagenes"],
    casosDeUso: [
        "Crear presentaciones",
        "Diseñar publicaciones",
        "Crear logos"
    ],
    precio: "Gratis / Pro",
    nota: 9.6,
    popularidad: 10,
    idiomas: ["Español","Inglés"],
    lanzamiento: 2023,
    destacado: true,
    logo: "assets/logos/canva.png",
    web: "https://www.canva.com"
},

{
    id: 18,
    nombre: "Recraft",
    empresa: "Recraft",
    descripcion: "Generador profesional de ilustraciones, iconos y gráficos vectoriales.",
    categorias: ["imagenes","diseno"],
    etiquetas: ["vector","iconos","logos","svg"],
    casosDeUso: [
        "Crear iconos",
        "Diseñar logotipos",
        "Gráficos vectoriales"
    ],
    precio: "Gratis / Pro",
    nota: 9.5,
    popularidad: 8,
    idiomas: ["Inglés"],
    lanzamiento: 2024,
    destacado: false,
    logo: "assets/logos/recraft.png",
    web: "https://www.recraft.ai"
},

{
    id: 19,
    nombre: "Playground AI",
    empresa: "Playground",
    descripcion: "Crear y editar imágenes mediante IA desde el navegador.",
    categorias: ["imagenes"],
    etiquetas: ["imagenes","editar","arte","fotografia"],
    casosDeUso: [
        "Editar imágenes",
        "Crear fotografías",
        "Diseño creativo"
    ],
    precio: "Gratis / Pro",
    nota: 9.4,
    popularidad: 8,
    idiomas: ["Inglés"],
    lanzamiento: 2022,
    destacado: false,
    logo: "assets/logos/playground.png",
    web: "https://playground.com"
},

{
    id: 20,
    nombre: "DreamStudio",
    empresa: "Stability AI",
    descripcion: "Plataforma oficial de Stable Diffusion para generar imágenes.",
    categorias: ["imagenes"],
    etiquetas: ["stable diffusion","imagenes","arte","ia"],
    casosDeUso: [
        "Crear imágenes",
        "Arte digital",
        "Diseño"
    ],
    precio: "Pago",
    nota: 9.3,
    popularidad: 8,
    idiomas: ["Inglés"],
    lanzamiento: 2022,
    destacado: false,
    logo: "assets/logos/dreamstudio.png",
    web: "https://dreamstudio.ai"
},,
{
    id: 21,
    nombre: "Runway",
    empresa: "Runway",
    descripcion: "Plataforma líder para crear y editar vídeos mediante inteligencia artificial.",
    categorias: ["video"],
    etiquetas: ["video","editar","cine","youtube","animacion"],
    casosDeUso: [
        "Crear vídeos",
        "Editar vídeos",
        "Eliminar fondos",
        "Generar escenas"
    ],
    precio: "Gratis / Pro",
    nota: 9.8,
    popularidad: 10,
    idiomas: ["Inglés"],
    lanzamiento: 2022,
    destacado: true,
    logo: "assets/logos/runway.png",
    web: "https://runwayml.com"
},

{
    id: 22,
    nombre: "Kling AI",
    empresa: "Kuaishou",
    descripcion: "Generador de vídeos hiperrealistas a partir de texto o imágenes.",
    categorias: ["video"],
    etiquetas: ["video","texto a video","animacion","ia"],
    casosDeUso: [
        "Crear vídeos",
        "Publicidad",
        "Redes sociales",
        "Animaciones"
    ],
    precio: "Gratis / Pro",
    nota: 9.8,
    popularidad: 9,
    idiomas: ["Inglés","Chino"],
    lanzamiento: 2024,
    destacado: true,
    logo: "assets/logos/kling.png",
    web: "https://klingai.com"
},

{
    id: 23,
    nombre: "Pika",
    empresa: "Pika Labs",
    descripcion: "Convierte texto e imágenes en vídeos de forma sencilla.",
    categorias: ["video"],
    etiquetas: ["video","animacion","texto a video"],
    casosDeUso: [
        "Crear vídeos cortos",
        "Animaciones",
        "Contenido para redes"
    ],
    precio: "Gratis / Pro",
    nota: 9.6,
    popularidad: 9,
    idiomas: ["Inglés"],
    lanzamiento: 2023,
    destacado: true,
    logo: "assets/logos/pika.png",
    web: "https://pika.art"
},

{
    id: 24,
    nombre: "Google Veo",
    empresa: "Google",
    descripcion: "Modelo de IA de Google para generar vídeos con gran realismo.",
    categorias: ["video"],
    etiquetas: ["video","google","texto a video","cine"],
    casosDeUso: [
        "Crear vídeos cinematográficos",
        "Publicidad",
        "Storytelling"
    ],
    precio: "Premium",
    nota: 9.9,
    popularidad: 10,
    idiomas: ["Inglés"],
    lanzamiento: 2024,
    destacado: true,
    logo: "assets/logos/veo.png",
    web: "https://deepmind.google"
},

{
    id: 25,
    nombre: "Luma Dream Machine",
    empresa: "Luma AI",
    descripcion: "Generador de vídeos realistas mediante inteligencia artificial.",
    categorias: ["video"],
    etiquetas: ["video","realismo","animacion","cine"],
    casosDeUso: [
        "Crear vídeos",
        "Animaciones",
        "Presentaciones"
    ],
    precio: "Gratis / Pro",
    nota: 9.7,
    popularidad: 9,
    idiomas: ["Inglés"],
    lanzamiento: 2024,
    destacado: true,
    logo: "assets/logos/luma.png",
    web: "https://lumalabs.ai"
},

{
    id: 26,
    nombre: "Synthesia",
    empresa: "Synthesia",
    descripcion: "Crea vídeos con avatares virtuales que hablan en múltiples idiomas.",
    categorias: ["video","audio"],
    etiquetas: ["avatar","presentaciones","voz","video"],
    casosDeUso: [
        "Cursos",
        "Formación",
        "Vídeos corporativos"
    ],
    precio: "Pago",
    nota: 9.5,
    popularidad: 9,
    idiomas: ["Español","Inglés"],
    lanzamiento: 2020,
    destacado: true,
    logo: "assets/logos/synthesia.png",
    web: "https://www.synthesia.io"
},

{
    id: 27,
    nombre: "HeyGen",
    empresa: "HeyGen",
    descripcion: "Generador de vídeos con avatares y doblaje mediante IA.",
    categorias: ["video","audio"],
    etiquetas: ["avatar","doblaje","video","voz"],
    casosDeUso: [
        "Marketing",
        "Vídeos para empresas",
        "Contenido para redes"
    ],
    precio: "Gratis / Pro",
    nota: 9.6,
    popularidad: 9,
    idiomas: ["Español","Inglés"],
    lanzamiento: 2023,
    destacado: true,
    logo: "assets/logos/heygen.png",
    web: "https://www.heygen.com"
},

{
    id: 28,
    nombre: "Descript",
    empresa: "Descript",
    descripcion: "Editor de vídeo y audio basado en la edición de texto.",
    categorias: ["video","audio"],
    etiquetas: ["podcast","editar","video","audio"],
    casosDeUso: [
        "Editar podcasts",
        "Editar vídeos",
        "Subtítulos"
    ],
    precio: "Gratis / Pro",
    nota: 9.4,
    popularidad: 8,
    idiomas: ["Inglés"],
    lanzamiento: 2019,
    destacado: false,
    logo: "assets/logos/descript.png",
    web: "https://www.descript.com"
},

{
    id: 29,
    nombre: "Opus Clip",
    empresa: "Opus",
    descripcion: "Convierte vídeos largos en clips virales para redes sociales.",
    categorias: ["video"],
    etiquetas: ["youtube","tiktok","shorts","reels"],
    casosDeUso: [
        "Crear Shorts",
        "TikTok",
        "Instagram Reels"
    ],
    precio: "Gratis / Pro",
    nota: 9.5,
    popularidad: 8,
    idiomas: ["Inglés"],
    lanzamiento: 2023,
    destacado: true,
    logo: "assets/logos/opusclip.png",
    web: "https://www.opus.pro"
},

{
    id: 30,
    nombre: "CapCut AI",
    empresa: "ByteDance",
    descripcion: "Funciones de inteligencia artificial integradas en el popular editor CapCut.",
    categorias: ["video"],
    etiquetas: ["capcut","editar","subtitulos","video"],
    casosDeUso: [
        "Editar vídeos",
        "TikTok",
        "Instagram",
        "YouTube"
    ],
    precio: "Gratis / Pro",
    nota: 9.5,
    popularidad: 10,
    idiomas: ["Español","Inglés"],
    lanzamiento: 2023,
    destacado: true,
    logo: "assets/logos/capcut.png",
    web: "https://www.capcut.com"
},,
{
    id: 31,
    nombre: "ElevenLabs",
    empresa: "ElevenLabs",
    descripcion: "Genera voces ultrarrealistas y permite clonar voces con inteligencia artificial.",
    categorias: ["audio"],
    etiquetas: ["voz","texto a voz","doblaje","narracion","podcast"],
    casosDeUso: [
        "Narrar vídeos",
        "Crear podcasts",
        "Doblar vídeos",
        "Clonar voces"
    ],
    precio: "Gratis / Pro",
    nota: 9.9,
    popularidad: 10,
    idiomas: ["Español","Inglés","Más de 30 idiomas"],
    lanzamiento: 2022,
    destacado: true,
    logo: "assets/logos/elevenlabs.png",
    web: "https://elevenlabs.io"
},

{
    id: 32,
    nombre: "Murf AI",
    empresa: "Murf",
    descripcion: "Convierte texto en narraciones profesionales con voces naturales.",
    categorias: ["audio"],
    etiquetas: ["voz","locucion","texto a voz","presentaciones"],
    casosDeUso: [
        "Vídeos de YouTube",
        "Cursos",
        "Publicidad",
        "Presentaciones"
    ],
    precio: "Gratis / Pro",
    nota: 9.5,
    popularidad: 8,
    idiomas: ["Español","Inglés"],
    lanzamiento: 2020,
    destacado: true,
    logo: "assets/logos/murf.png",
    web: "https://murf.ai"
},

{
    id: 33,
    nombre: "PlayHT",
    empresa: "PlayHT",
    descripcion: "Generador de voces IA de alta calidad para contenido profesional.",
    categorias: ["audio"],
    etiquetas: ["voz","tts","texto a voz","podcast"],
    casosDeUso: [
        "Narraciones",
        "Audiolibros",
        "Podcasts"
    ],
    precio: "Gratis / Pro",
    nota: 9.4,
    popularidad: 8,
    idiomas: ["Español","Inglés"],
    lanzamiento: 2021,
    destacado: false,
    logo: "assets/logos/playht.png",
    web: "https://play.ht"
},

{
    id: 34,
    nombre: "NotebookLM",
    empresa: "Google",
    descripcion: "Asistente inteligente que analiza documentos y puede generar resúmenes y podcasts.",
    categorias: ["educacion","productividad","audio"],
    etiquetas: ["pdf","documentos","estudiar","podcast","google"],
    casosDeUso: [
        "Estudiar",
        "Resumir apuntes",
        "Analizar documentos",
        "Crear podcasts"
    ],
    precio: "Gratis",
    nota: 9.8,
    popularidad: 10,
    idiomas: ["Español","Inglés"],
    lanzamiento: 2023,
    destacado: true,
    logo: "assets/logos/notebooklm.png",
    web: "https://notebooklm.google"
},

{
    id: 35,
    nombre: "Speechify",
    empresa: "Speechify",
    descripcion: "Lee cualquier texto en voz alta utilizando voces naturales.",
    categorias: ["audio","educacion"],
    etiquetas: ["leer","voz","texto a voz","pdf"],
    casosDeUso: [
        "Escuchar documentos",
        "Aprender idiomas",
        "Estudiar"
    ],
    precio: "Gratis / Premium",
    nota: 9.3,
    popularidad: 8,
    idiomas: ["Español","Inglés"],
    lanzamiento: 2017,
    destacado: false,
    logo: "assets/logos/speechify.png",
    web: "https://speechify.com"
},

{
    id: 36,
    nombre: "Whisper",
    empresa: "OpenAI",
    descripcion: "Modelo de reconocimiento de voz para transcribir audio con gran precisión.",
    categorias: ["audio"],
    etiquetas: ["transcripcion","audio","voz","subtitulos"],
    casosDeUso: [
        "Transcribir entrevistas",
        "Subtitular vídeos",
        "Convertir voz en texto"
    ],
    precio: "Gratis",
    nota: 9.7,
    popularidad: 9,
    idiomas: ["Más de 90 idiomas"],
    lanzamiento: 2022,
    destacado: true,
    logo: "assets/logos/whisper.png",
    web: "https://openai.com/research/whisper"
},

{
    id: 37,
    nombre: "AssemblyAI",
    empresa: "AssemblyAI",
    descripcion: "API de transcripción y análisis avanzado de voz.",
    categorias: ["audio"],
    etiquetas: ["api","transcripcion","voz"],
    casosDeUso: [
        "Aplicaciones",
        "Subtítulos",
        "Análisis de llamadas"
    ],
    precio: "Pago",
    nota: 9.2,
    popularidad: 7,
    idiomas: ["Inglés"],
    lanzamiento: 2020,
    destacado: false,
    logo: "assets/logos/assemblyai.png",
    web: "https://www.assemblyai.com"
},

{
    id: 38,
    nombre: "Resemble AI",
    empresa: "Resemble AI",
    descripcion: "Plataforma especializada en clonación y generación de voces.",
    categorias: ["audio"],
    etiquetas: ["voz","clonar voz","tts"],
    casosDeUso: [
        "Videojuegos",
        "Publicidad",
        "Asistentes virtuales"
    ],
    precio: "Pago",
    nota: 9.3,
    popularidad: 7,
    idiomas: ["Inglés"],
    lanzamiento: 2019,
    destacado: false,
    logo: "assets/logos/resemble.png",
    web: "https://www.resemble.ai"
},

{
    id: 39,
    nombre: "Adobe Podcast",
    empresa: "Adobe",
    descripcion: "Mejora automáticamente la calidad del audio eliminando ruido y eco.",
    categorias: ["audio"],
    etiquetas: ["podcast","microfono","audio","limpiar sonido"],
    casosDeUso: [
        "Mejorar grabaciones",
        "Podcasts",
        "YouTube"
    ],
    precio: "Gratis / Premium",
    nota: 9.5,
    popularidad: 8,
    idiomas: ["Inglés"],
    lanzamiento: 2023,
    destacado: true,
    logo: "assets/logos/adobepodcast.png",
    web: "https://podcast.adobe.com"
},

{
    id: 40,
    nombre: "Krisp",
    empresa: "Krisp",
    descripcion: "Elimina ruido de fondo en llamadas y grabaciones en tiempo real.",
    categorias: ["audio","productividad"],
    etiquetas: ["microfono","ruido","meet","zoom"],
    casosDeUso: [
        "Videollamadas",
        "Trabajo remoto",
        "Streaming"
    ],
    precio: "Gratis / Pro",
    nota: 9.4,
    popularidad: 8,
    idiomas: ["Inglés"],
    lanzamiento: 2017,
    destacado: false,
    logo: "assets/logos/krisp.png",
    web: "https://krisp.ai"
}
,
{
    nombre: "Aider",
    empresa: "Aider",
    descripcion: "Programa con IA directamente desde la terminal usando tu propio repositorio.",
    categorias: ["programacion"],
    precio: "Gratis / Premium",
    web: "https://aider.chat",
    nota: 9.0
},
{
    nombre: "Continue",
    empresa: "Continue.dev",
    descripcion: "Extensión open source para programar con IA dentro de VS Code y JetBrains.",
    categorias: ["programacion"],
    precio: "Gratis",
    web: "https://continue.dev",
    nota: 9.2
},
{
    nombre: "Codeium",
    empresa: "Codeium",
    descripcion: "Autocompletado de código con inteligencia artificial compatible con múltiples IDE.",
    categorias: ["programacion"],
    precio: "Gratis / Premium",
    web: "https://codeium.com",
    nota: 9.1
},
{
    nombre: "Tabnine",
    empresa: "Tabnine",
    descripcion: "Asistente de programación con sugerencias inteligentes de código.",
    categorias: ["programacion"],
    precio: "Gratis / Premium",
    web: "https://www.tabnine.com",
    nota: 8.8
},
{
    nombre: "Sourcegraph Cody",
    empresa: "Sourcegraph",
    descripcion: "Comprende proyectos completos y ayuda a escribir y explicar código.",
    categorias: ["programacion"],
    precio: "Gratis / Premium",
    web: "https://sourcegraph.com/cody",
    nota: 9.0
},
{
    nombre: "Amazon Q Developer",
    empresa: "Amazon",
    descripcion: "Asistente de IA para desarrollar aplicaciones y trabajar con AWS.",
    categorias: ["programacion"],
    precio: "Gratis / Premium",
    web: "https://aws.amazon.com/q",
    nota: 8.9
},
{
    nombre: "Blackbox AI",
    empresa: "Blackbox",
    descripcion: "Buscador y asistente para desarrolladores con generación de código.",
    categorias: ["programacion"],
    precio: "Gratis / Premium",
    web: "https://www.blackbox.ai",
    nota: 8.9
},
{
    nombre: "Phind",
    empresa: "Phind",
    descripcion: "Motor de búsqueda con IA diseñado especialmente para programadores.",
    categorias: ["programacion"],
    precio: "Gratis / Premium",
    web: "https://www.phind.com",
    nota: 9.3
},
{
    nombre: "Pieces for Developers",
    empresa: "Pieces",
    descripcion: "Guarda, organiza y reutiliza fragmentos de código con ayuda de IA.",
    categorias: ["programacion"],
    precio: "Gratis",
    web: "https://pieces.app",
    nota: 8.8
},
{
    nombre: "Qodo",
    empresa: "Qodo",
    descripcion: "Genera pruebas, revisa código y mejora la calidad del software mediante IA.",
    categorias: ["programacion"],
    precio: "Gratis / Premium",
    web: "https://www.qodo.ai",
    nota: 9.0
},
{
    nombre: "Warp",
    empresa: "Warp",
    descripcion: "Terminal moderna con funciones de inteligencia artificial integradas.",
    categorias: ["programacion"],
    precio: "Gratis / Premium",
    web: "https://www.warp.dev",
    nota: 9.1
},
{
    nombre: "Mintlify",
    empresa: "Mintlify",
    descripcion: "Genera documentación técnica automáticamente a partir del código.",
    categorias: ["programacion"],
    precio: "Gratis / Premium",
    web: "https://mintlify.com",
    nota: 8.9
},
{
    nombre: "Codiga",
    empresa: "Codiga",
    descripcion: "Analiza código en tiempo real para detectar errores y malas prácticas.",
    categorias: ["programacion"],
    precio: "Gratis / Premium",
    web: "https://www.codiga.io",
    nota: 8.7
},
{
    nombre: "CodeRabbit",
    empresa: "CodeRabbit",
    descripcion: "Revisa automáticamente los Pull Requests utilizando IA.",
    categorias: ["programacion"],
    precio: "Gratis / Premium",
    web: "https://coderabbit.ai",
    nota: 9.2
},
{
    nombre: "Sweep AI",
    empresa: "Sweep",
    descripcion: "Convierte incidencias de GitHub en cambios automáticos de código.",
    categorias: ["programacion"],
    precio: "Gratis / Premium",
    web: "https://sweep.dev",
    nota: 8.9
},
{
    nombre: "Mutable AI",
    empresa: "Mutable",
    descripcion: "Genera código, documentación y pruebas mediante inteligencia artificial.",
    categorias: ["programacion"],
    precio: "Gratis / Premium",
    web: "https://mutable.ai",
    nota: 8.8
},
{
    nombre: "Bito",
    empresa: "Bito",
    descripcion: "Asistente para escribir, explicar y optimizar código desde el IDE.",
    categorias: ["programacion"],
    precio: "Gratis / Premium",
    web: "https://bito.ai",
    nota: 8.9
},
{
    nombre: "Figstack",
    empresa: "Figstack",
    descripcion: "Explica código, traduce entre lenguajes y genera documentación.",
    categorias: ["programacion"],
    precio: "Gratis / Premium",
    web: "https://www.figstack.com",
    nota: 8.7
},
{
    nombre: "AskCodi",
    empresa: "Assistiv.ai",
    descripcion: "Generador de código y consultas SQL impulsado por IA.",
    categorias: ["programacion"],
    precio: "Gratis / Premium",
    web: "https://www.askcodi.com",
    nota: 8.8
},
{
    nombre: "OpenDevin",
    empresa: "OpenDevin",
    descripcion: "Proyecto open source que busca crear un desarrollador autónomo basado en IA.",
    categorias: ["programacion"],
    precio: "Gratis",
    web: "https://opendevin.github.io",
    nota: 8.9
}
,
{
    nombre: "Le Chat",
    empresa: "Mistral AI",
    descripcion: "Chatbot de IA desarrollado por Mistral con respuestas rápidas y soporte para múltiples tareas.",
    categorias: ["texto"],
    precio: "Gratis / Premium",
    web: "https://chat.mistral.ai",
    nota: 9.1
},
{
    nombre: "Pi",
    empresa: "Inflection AI",
    descripcion: "Asistente conversacional centrado en conversaciones naturales y apoyo personal.",
    categorias: ["texto"],
    precio: "Gratis",
    web: "https://pi.ai",
    nota: 8.9
},
{
    nombre: "YouChat",
    empresa: "You.com",
    descripcion: "Buscador y chatbot con IA capaz de responder preguntas y generar contenido.",
    categorias: ["texto"],
    precio: "Gratis / Premium",
    web: "https://you.com",
    nota: 8.8
},
{
    nombre: "Poe",
    empresa: "Quora",
    descripcion: "Plataforma que reúne múltiples modelos de IA en un solo lugar.",
    categorias: ["texto"],
    precio: "Gratis / Premium",
    web: "https://poe.com",
    nota: 9.2
},
{
    nombre: "HuggingChat",
    empresa: "Hugging Face",
    descripcion: "Chatbot gratuito basado en modelos open source.",
    categorias: ["texto"],
    precio: "Gratis",
    web: "https://huggingface.co/chat",
    nota: 8.8
},
{
    nombre: "DeepAI Chat",
    empresa: "DeepAI",
    descripcion: "Asistente conversacional para responder preguntas y generar texto.",
    categorias: ["texto"],
    precio: "Gratis / Premium",
    web: "https://deepai.org/chat",
    nota: 8.5
},
{
    nombre: "Character.AI",
    empresa: "Character Technologies",
    descripcion: "Permite conversar con personajes creados por la comunidad o personalizados.",
    categorias: ["texto"],
    precio: "Gratis / Premium",
    web: "https://character.ai",
    nota: 9.0
},
{
    nombre: "Komo AI",
    empresa: "Komo",
    descripcion: "Motor de búsqueda con IA orientado a obtener respuestas rápidas.",
    categorias: ["texto"],
    precio: "Gratis",
    web: "https://komo.ai",
    nota: 8.6
},
{
    nombre: "Forefront AI",
    empresa: "Forefront",
    descripcion: "Chat con múltiples modelos y herramientas de productividad.",
    categorias: ["texto"],
    precio: "Gratis / Premium",
    web: "https://www.forefront.ai",
    nota: 8.7
},
{
    nombre: "Ora",
    empresa: "Ora",
    descripcion: "Permite crear y compartir chatbots personalizados sin programar.",
    categorias: ["texto"],
    precio: "Gratis / Premium",
    web: "https://ora.ai",
    nota: 8.6
},
{
    nombre: "Chatsonic",
    empresa: "Writesonic",
    descripcion: "Asistente conversacional con acceso a información actual y generación de contenido.",
    categorias: ["texto"],
    precio: "Gratis / Premium",
    web: "https://writesonic.com/chat",
    nota: 8.9
},
{
    nombre: "Jasper Chat",
    empresa: "Jasper",
    descripcion: "Chatbot orientado a marketing y creación de contenidos.",
    categorias: ["texto"],
    precio: "Premium",
    web: "https://www.jasper.ai",
    nota: 8.8
},
{
    nombre: "Nova AI Chat",
    empresa: "ScaleUp",
    descripcion: "Asistente de IA disponible para móvil y web.",
    categorias: ["texto"],
    precio: "Gratis / Premium",
    web: "https://novaapp.ai",
    nota: 8.5
},
{
    nombre: "FlowGPT",
    empresa: "FlowGPT",
    descripcion: "Comunidad para descubrir y utilizar miles de prompts de IA.",
    categorias: ["texto"],
    precio: "Gratis",
    web: "https://flowgpt.com",
    nota: 8.8
},
{
    nombre: "Luzia",
    empresa: "Luzia",
    descripcion: "Asistente de IA integrado con WhatsApp para responder preguntas y generar contenido.",
    categorias: ["texto"],
    precio: "Gratis",
    web: "https://www.luzia.com",
    nota: 8.9
},
{
    nombre: "OpenRouter Chat",
    empresa: "OpenRouter",
    descripcion: "Accede desde una única plataforma a decenas de modelos de lenguaje.",
    categorias: ["texto"],
    precio: "Gratis / Premium",
    web: "https://openrouter.ai",
    nota: 9.0
},
{
    nombre: "Duck.ai",
    empresa: "DuckDuckGo",
    descripcion: "Servicio de chat con IA centrado en la privacidad.",
    categorias: ["texto"],
    precio: "Gratis",
    web: "https://duck.ai",
    nota: 8.8
},
{
    nombre: "Abacus AI Chat",
    empresa: "Abacus AI",
    descripcion: "Asistente conversacional para uso personal y profesional.",
    categorias: ["texto"],
    precio: "Gratis / Premium",
    web: "https://abacus.ai",
    nota: 8.7
},
{
    nombre: "Botsonic",
    empresa: "Writesonic",
    descripcion: "Creador de chatbots personalizados entrenados con tus propios datos.",
    categorias: ["texto"],
    precio: "Gratis / Premium",
    web: "https://writesonic.com/botsonic",
    nota: 8.8
},
{
    nombre: "DeepSeek Chat",
    empresa: "DeepSeek",
    descripcion: "Asistente conversacional basado en los modelos de lenguaje de DeepSeek.",
    categorias: ["texto"],
    precio: "Gratis",
    web: "https://chat.deepseek.com",
    nota: 9.3
}
,
{
    nombre: "Playground AI",
    empresa: "Playground",
    descripcion: "Genera y edita imágenes mediante inteligencia artificial con una interfaz sencilla.",
    categorias: ["imagenes"],
    precio: "Gratis / Premium",
    web: "https://playground.com",
    nota: 9.1
},
{
    nombre: "Adobe Firefly",
    empresa: "Adobe",
    descripcion: "IA de Adobe para crear imágenes, efectos y relleno generativo.",
    categorias: ["imagenes"],
    precio: "Gratis / Premium",
    web: "https://firefly.adobe.com",
    nota: 9.3
},
{
    nombre: "Dream by WOMBO",
    empresa: "WOMBO",
    descripcion: "Generador de arte con IA a partir de descripciones de texto.",
    categorias: ["imagenes"],
    precio: "Gratis / Premium",
    web: "https://dream.ai",
    nota: 8.8
},
{
    nombre: "NightCafe",
    empresa: "NightCafe",
    descripcion: "Plataforma para crear imágenes artísticas utilizando distintos modelos de IA.",
    categorias: ["imagenes"],
    precio: "Gratis / Premium",
    web: "https://nightcafe.studio",
    nota: 8.9
},
{
    nombre: "Artbreeder",
    empresa: "Artbreeder",
    descripcion: "Combina y modifica imágenes mediante inteligencia artificial.",
    categorias: ["imagenes"],
    precio: "Gratis / Premium",
    web: "https://www.artbreeder.com",
    nota: 8.8
},
{
    nombre: "Craiyon",
    empresa: "Craiyon",
    descripcion: "Generador gratuito de imágenes a partir de texto.",
    categorias: ["imagenes"],
    precio: "Gratis",
    web: "https://www.craiyon.com",
    nota: 8.4
},
{
    nombre: "Mage.space",
    empresa: "Mage",
    descripcion: "Generador de imágenes basado en modelos open source.",
    categorias: ["imagenes"],
    precio: "Gratis / Premium",
    web: "https://www.mage.space",
    nota: 8.8
},
{
    nombre: "Krea AI",
    empresa: "Krea",
    descripcion: "Generación y mejora de imágenes en tiempo real mediante IA.",
    categorias: ["imagenes"],
    precio: "Gratis / Premium",
    web: "https://www.krea.ai",
    nota: 9.2
},
{
    nombre: "OpenArt",
    empresa: "OpenArt",
    descripcion: "Generador de imágenes y biblioteca de prompts para IA.",
    categorias: ["imagenes"],
    precio: "Gratis / Premium",
    web: "https://openart.ai",
    nota: 9.0
},
{
    nombre: "SeaArt AI",
    empresa: "SeaArt",
    descripcion: "Generador de ilustraciones y arte digital con múltiples estilos.",
    categorias: ["imagenes"],
    precio: "Gratis / Premium",
    web: "https://www.seaart.ai",
    nota: 8.9
},
{
    nombre: "PixAI",
    empresa: "PixAI",
    descripcion: "Especializado en generar ilustraciones de estilo anime mediante IA.",
    categorias: ["imagenes"],
    precio: "Gratis / Premium",
    web: "https://pixai.art",
    nota: 8.8
},
{
    nombre: "Fooocus",
    empresa: "Fooocus",
    descripcion: "Interfaz open source para generar imágenes de alta calidad con Stable Diffusion.",
    categorias: ["imagenes"],
    precio: "Gratis",
    web: "https://github.com/lllyasviel/Fooocus",
    nota: 9.0
},
{
    nombre: "Clipdrop",
    empresa: "Jasper",
    descripcion: "Suite de IA para generar, editar y mejorar imágenes.",
    categorias: ["imagenes"],
    precio: "Gratis / Premium",
    web: "https://clipdrop.co",
    nota: 9.1
},
{
    nombre: "Canva AI",
    empresa: "Canva",
    descripcion: "Generador de imágenes integrado dentro de Canva.",
    categorias: ["imagenes"],
    precio: "Gratis / Premium",
    web: "https://www.canva.com",
    nota: 8.9
},
{
    nombre: "Fotor AI Image Generator",
    empresa: "Fotor",
    descripcion: "Generador de imágenes mediante IA integrado con el editor Fotor.",
    categorias: ["imagenes"],
    precio: "Gratis / Premium",
    web: "https://www.fotor.com",
    nota: 8.7
},
{
    nombre: "Picsart AI",
    empresa: "Picsart",
    descripcion: "Crea y edita imágenes utilizando inteligencia artificial.",
    categorias: ["imagenes"],
    precio: "Gratis / Premium",
    web: "https://picsart.com",
    nota: 8.8
},
{
    nombre: "Deep Dream Generator",
    empresa: "Deep Dream",
    descripcion: "Generador artístico con efectos visuales inspirados en redes neuronales.",
    categorias: ["imagenes"],
    precio: "Gratis / Premium",
    web: "https://deepdreamgenerator.com",
    nota: 8.6
},
{
    nombre: "Imagine.art",
    empresa: "Imagine",
    descripcion: "Plataforma para crear imágenes realistas y arte digital mediante IA.",
    categorias: ["imagenes"],
    precio: "Gratis / Premium",
    web: "https://www.imagine.art",
    nota: 8.8
},
{
    nombre: "Dzine",
    empresa: "Dzine",
    descripcion: "Herramienta de diseño con IA para generar imágenes y recursos gráficos.",
    categorias: ["imagenes"],
    precio: "Gratis / Premium",
    web: "https://www.dzine.ai",
    nota: 8.7
},
{
    nombre: "Photo AI",
    empresa: "Photo AI",
    descripcion: "Genera fotografías realistas de personas y productos mediante IA.",
    categorias: ["imagenes"],
    precio: "Premium",
    web: "https://photoai.com",
    nota: 9.0
}
,
{
    nombre: "Luma Dream Machine",
    empresa: "Luma AI",
    descripcion: "Genera vídeos realistas a partir de texto o imágenes mediante IA.",
    categorias: ["video"],
    precio: "Gratis / Premium",
    web: "https://dream-machine.lumalabs.ai",
    nota: 9.5
},
{
    nombre: "Pika",
    empresa: "Pika Labs",
    descripcion: "Crea vídeos con inteligencia artificial a partir de descripciones de texto.",
    categorias: ["video"],
    precio: "Gratis / Premium",
    web: "https://pika.art",
    nota: 9.3
},
{
    nombre: "Runway",
    empresa: "Runway",
    descripcion: "Plataforma profesional para generar y editar vídeos mediante IA.",
    categorias: ["video"],
    precio: "Gratis / Premium",
    web: "https://runwayml.com",
    nota: 9.6
},
{
    nombre: "Haiper",
    empresa: "Haiper",
    descripcion: "Generador de vídeos con IA a partir de texto e imágenes.",
    categorias: ["video"],
    precio: "Gratis",
    web: "https://haiper.ai",
    nota: 9.1
},
{
    nombre: "PixVerse",
    empresa: "PixVerse",
    descripcion: "Convierte texto e imágenes en vídeos de alta calidad.",
    categorias: ["video"],
    precio: "Gratis / Premium",
    web: "https://app.pixverse.ai",
    nota: 9.0
},
{
    nombre: "Vidu",
    empresa: "ShengShu AI",
    descripcion: "Modelo de IA especializado en generación rápida de vídeo.",
    categorias: ["video"],
    precio: "Gratis / Premium",
    web: "https://www.vidu.com",
    nota: 9.1
},
{
    nombre: "Hailuo AI",
    empresa: "MiniMax",
    descripcion: "Generador de vídeo con IA capaz de producir escenas realistas.",
    categorias: ["video"],
    precio: "Gratis / Premium",
    web: "https://hailuoai.video",
    nota: 9.0
},
{
    nombre: "Kling AI",
    empresa: "Kuaishou",
    descripcion: "Modelo de IA para crear vídeos realistas desde texto.",
    categorias: ["video"],
    precio: "Gratis / Premium",
    web: "https://klingai.com",
    nota: 9.4
},
{
    nombre: "InVideo AI",
    empresa: "InVideo",
    descripcion: "Genera vídeos completos para redes sociales a partir de una idea.",
    categorias: ["video"],
    precio: "Gratis / Premium",
    web: "https://invideo.io",
    nota: 9.0
},
{
    nombre: "Fliki",
    empresa: "Fliki",
    descripcion: "Transforma texto en vídeos con narración mediante IA.",
    categorias: ["video"],
    precio: "Gratis / Premium",
    web: "https://fliki.ai",
    nota: 8.9
},
{
    nombre: "HeyGen",
    empresa: "HeyGen",
    descripcion: "Crea avatares que hablan y vídeos profesionales con IA.",
    categorias: ["video"],
    precio: "Gratis / Premium",
    web: "https://www.heygen.com",
    nota: 9.3
},
{
    nombre: "Synthesia",
    empresa: "Synthesia",
    descripcion: "Genera vídeos con presentadores virtuales en múltiples idiomas.",
    categorias: ["video"],
    precio: "Premium",
    web: "https://www.synthesia.io",
    nota: 9.4
},
{
    nombre: "D-ID",
    empresa: "D-ID",
    descripcion: "Anima fotografías y crea avatares parlantes mediante IA.",
    categorias: ["video"],
    precio: "Gratis / Premium",
    web: "https://www.d-id.com",
    nota: 8.9
},
{
    nombre: "Colossyan",
    empresa: "Colossyan",
    descripcion: "Plataforma para crear vídeos corporativos con avatares de IA.",
    categorias: ["video"],
    precio: "Gratis / Premium",
    web: "https://www.colossyan.com",
    nota: 8.8
},
{
    nombre: "Elai.io",
    empresa: "Elai",
    descripcion: "Convierte texto en vídeos educativos y empresariales.",
    categorias: ["video"],
    precio: "Gratis / Premium",
    web: "https://elai.io",
    nota: 8.8
},
{
    nombre: "Hour One",
    empresa: "Hour One",
    descripcion: "Genera vídeos con presentadores virtuales de aspecto realista.",
    categorias: ["video"],
    precio: "Premium",
    web: "https://hourone.ai",
    nota: 8.8
},
{
    nombre: "DeepBrain AI",
    empresa: "DeepBrain AI",
    descripcion: "Crea vídeos con avatares hiperrealistas para empresas.",
    categorias: ["video"],
    precio: "Premium",
    web: "https://www.deepbrain.io",
    nota: 8.9
},
{
    nombre: "Veed AI",
    empresa: "VEED",
    descripcion: "Editor de vídeo online con subtítulos, doblaje y herramientas de IA.",
    categorias: ["video"],
    precio: "Gratis / Premium",
    web: "https://www.veed.io",
    nota: 9.1
},
{
    nombre: "Kapwing AI",
    empresa: "Kapwing",
    descripcion: "Editor de vídeo con funciones de generación y edición mediante IA.",
    categorias: ["video"],
    precio: "Gratis / Premium",
    web: "https://www.kapwing.com",
    nota: 8.9
},
{
    nombre: "Descript",
    empresa: "Descript",
    descripcion: "Edita vídeo y audio como si estuvieras editando un documento de texto.",
    categorias: ["video"],
    precio: "Gratis / Premium",
    web: "https://www.descript.com",
    nota: 9.2
}
,
{
    nombre: "ElevenLabs",
    empresa: "ElevenLabs",
    descripcion: "Genera voces realistas, clona voces y convierte texto en audio mediante IA.",
    categorias: ["audio"],
    precio: "Gratis / Premium",
    web: "https://elevenlabs.io",
    nota: 9.7
},
{
    nombre: "Suno",
    empresa: "Suno",
    descripcion: "Genera canciones completas con letra, voz e instrumentos mediante IA.",
    categorias: ["musica"],
    precio: "Gratis / Premium",
    web: "https://suno.com",
    nota: 9.6
},
{
    nombre: "Udio",
    empresa: "Uncharted Labs",
    descripcion: "Crea canciones de alta calidad a partir de una descripción.",
    categorias: ["musica"],
    precio: "Gratis / Premium",
    web: "https://udio.com",
    nota: 9.5
},
{
    nombre: "Mubert",
    empresa: "Mubert",
    descripcion: "Genera música libre de derechos para vídeos, podcasts y streaming.",
    categorias: ["musica"],
    precio: "Gratis / Premium",
    web: "https://mubert.com",
    nota: 9.0
},
{
    nombre: "AIVA",
    empresa: "AIVA",
    descripcion: "Compone música original para cine, videojuegos y contenido digital.",
    categorias: ["musica"],
    precio: "Gratis / Premium",
    web: "https://www.aiva.ai",
    nota: 9.1
},
{
    nombre: "Soundraw",
    empresa: "Soundraw",
    descripcion: "Genera música personalizada adaptada al estilo que elijas.",
    categorias: ["musica"],
    precio: "Premium",
    web: "https://soundraw.io",
    nota: 9.0
},
{
    nombre: "Boomy",
    empresa: "Boomy",
    descripcion: "Crea canciones originales en pocos segundos mediante IA.",
    categorias: ["musica"],
    precio: "Gratis / Premium",
    web: "https://boomy.com",
    nota: 8.8
},
{
    nombre: "Voicemod AI Voices",
    empresa: "Voicemod",
    descripcion: "Modifica y genera voces con inteligencia artificial en tiempo real.",
    categorias: ["audio"],
    precio: "Gratis / Premium",
    web: "https://www.voicemod.net",
    nota: 8.9
},
{
    nombre: "PlayHT",
    empresa: "PlayHT",
    descripcion: "Convierte texto en voz utilizando cientos de voces naturales.",
    categorias: ["audio"],
    precio: "Gratis / Premium",
    web: "https://play.ht",
    nota: 9.2
},
{
    nombre: "Murf AI",
    empresa: "Murf",
    descripcion: "Generador de locuciones profesionales mediante inteligencia artificial.",
    categorias: ["audio"],
    precio: "Gratis / Premium",
    web: "https://murf.ai",
    nota: 9.2
},
{
    nombre: "Speechify",
    empresa: "Speechify",
    descripcion: "Lee documentos y páginas web con voces naturales generadas por IA.",
    categorias: ["audio"],
    precio: "Gratis / Premium",
    web: "https://speechify.com",
    nota: 9.0
},
{
    nombre: "Kits AI",
    empresa: "Kits AI",
    descripcion: "Plataforma para crear y clonar voces destinadas a producción musical.",
    categorias: ["audio"],
    precio: "Gratis / Premium",
    web: "https://www.kits.ai",
    nota: 9.0
},
{
    nombre: "Resemble AI",
    empresa: "Resemble AI",
    descripcion: "Clona voces y genera locuciones personalizadas mediante IA.",
    categorias: ["audio"],
    precio: "Gratis / Premium",
    web: "https://www.resemble.ai",
    nota: 8.9
},
{
    nombre: "LALAL.AI",
    empresa: "LALAL.AI",
    descripcion: "Separa voces e instrumentos de canciones mediante IA.",
    categorias: ["audio"],
    precio: "Gratis / Premium",
    web: "https://www.lalal.ai",
    nota: 9.1
},
{
    nombre: "Cleanvoice AI",
    empresa: "Cleanvoice",
    descripcion: "Elimina muletillas, silencios y ruidos de grabaciones automáticamente.",
    categorias: ["audio"],
    precio: "Gratis / Premium",
    web: "https://cleanvoice.ai",
    nota: 8.8
},
{
    nombre: "Adobe Podcast",
    empresa: "Adobe",
    descripcion: "Mejora la calidad de voz de grabaciones y podcasts mediante IA.",
    categorias: ["audio"],
    precio: "Gratis / Premium",
    web: "https://podcast.adobe.com",
    nota: 9.4
},
{
    nombre: "Riffusion",
    empresa: "Riffusion",
    descripcion: "Genera música mediante modelos de difusión a partir de texto.",
    categorias: ["musica"],
    precio: "Gratis",
    web: "https://www.riffusion.com",
    nota: 8.9
},
{
    nombre: "Beatoven.ai",
    empresa: "Beatoven",
    descripcion: "Genera música de fondo personalizada para creadores de contenido.",
    categorias: ["musica"],
    precio: "Gratis / Premium",
    web: "https://www.beatoven.ai",
    nota: 8.8
},
{
    nombre: "Voicemaker",
    empresa: "Voicemaker",
    descripcion: "Convierte texto en voz utilizando múltiples idiomas y estilos.",
    categorias: ["audio"],
    precio: "Gratis / Premium",
    web: "https://voicemaker.in",
    nota: 8.7
},
{
    nombre: "Voice.ai",
    empresa: "Voice.ai",
    descripcion: "Modificador de voz en tiempo real con modelos de IA.",
    categorias: ["audio"],
    precio: "Gratis / Premium",
    web: "https://voice.ai",
    nota: 8.8
},
{
    nombre: "Ocoya",
    empresa: "Ocoya",
    descripcion: "Genera publicaciones para redes sociales con ayuda de IA.",
    categorias: ["marketing"],
    precio: "Gratis / Premium",
    web: "https://www.ocoya.com",
    nota: 8.8
},
{
    nombre: "Predis.ai",
    empresa: "Predis",
    descripcion: "Crea publicaciones, anuncios y contenido para redes sociales automáticamente.",
    categorias: ["marketing"],
    precio: "Gratis / Premium",
    web: "https://predis.ai",
    nota: 9.0
},
{
    nombre: "AdCreative.ai",
    empresa: "AdCreative",
    descripcion: "Genera creatividades publicitarias optimizadas para campañas.",
    categorias: ["marketing"],
    precio: "Premium",
    web: "https://www.adcreative.ai",
    nota: 9.2
},
{
    nombre: "Anyword",
    empresa: "Anyword",
    descripcion: "Redacta textos publicitarios optimizados para aumentar conversiones.",
    categorias: ["marketing"],
    precio: "Premium",
    web: "https://anyword.com",
    nota: 9.1
},
{
    nombre: "Simplified",
    empresa: "Simplified",
    descripcion: "Suite de IA para diseño, copywriting y gestión de redes sociales.",
    categorias: ["marketing"],
    precio: "Gratis / Premium",
    web: "https://simplified.com",
    nota: 8.9
},
{
    nombre: "Hypotenuse AI",
    empresa: "Hypotenuse",
    descripcion: "Genera descripciones de productos, blogs y textos para ecommerce.",
    categorias: ["marketing"],
    precio: "Premium",
    web: "https://www.hypotenuse.ai",
    nota: 8.9
},
{
    nombre: "Surfer AI",
    empresa: "Surfer SEO",
    descripcion: "Escribe artículos optimizados para posicionar en Google.",
    categorias: ["marketing"],
    precio: "Premium",
    web: "https://surferseo.com",
    nota: 9.2
},
{
    nombre: "Scalenut",
    empresa: "Scalenut",
    descripcion: "Plataforma de SEO e IA para generar contenido optimizado.",
    categorias: ["marketing"],
    precio: "Gratis / Premium",
    web: "https://www.scalenut.com",
    nota: 9.0
},
{
    nombre: "Frase",
    empresa: "Frase",
    descripcion: "Analiza resultados de Google y crea contenido SEO mediante IA.",
    categorias: ["marketing"],
    precio: "Premium",
    web: "https://www.frase.io",
    nota: 9.0
},
{
    nombre: "NeuronWriter",
    empresa: "NeuronWriter",
    descripcion: "Editor SEO con recomendaciones basadas en inteligencia artificial.",
    categorias: ["marketing"],
    precio: "Premium",
    web: "https://neuronwriter.com",
    nota: 8.9
},
{
    nombre: "Outranking",
    empresa: "Outranking",
    descripcion: "Genera contenido optimizado y mejora el posicionamiento web.",
    categorias: ["marketing"],
    precio: "Premium",
    web: "https://www.outranking.io",
    nota: 8.8
},
{
    nombre: "Brand24 AI",
    empresa: "Brand24",
    descripcion: "Monitoriza menciones de una marca y analiza el sentimiento con IA.",
    categorias: ["marketing"],
    precio: "Premium",
    web: "https://brand24.com",
    nota: 8.8
},
{
    nombre: "Taplio",
    empresa: "Taplio",
    descripcion: "Ayuda a crecer en LinkedIn generando publicaciones con IA.",
    categorias: ["marketing"],
    precio: "Premium",
    web: "https://taplio.com",
    nota: 9.0
},
{
    nombre: "PostNitro",
    empresa: "PostNitro",
    descripcion: "Genera carruseles profesionales para LinkedIn e Instagram.",
    categorias: ["marketing"],
    precio: "Gratis / Premium",
    web: "https://postnitro.ai",
    nota: 8.8
},
{
    nombre: "Vista Social AI",
    empresa: "Vista Social",
    descripcion: "Gestiona redes sociales y crea contenido utilizando IA.",
    categorias: ["marketing"],
    precio: "Gratis / Premium",
    web: "https://vistasocial.com",
    nota: 8.7
},
{
    nombre: "Narrato AI",
    empresa: "Narrato",
    descripcion: "Genera artículos, emails y contenido para marketing.",
    categorias: ["marketing"],
    precio: "Gratis / Premium",
    web: "https://narrato.io",
    nota: 8.8
},
{
    nombre: "Unbounce Smart Copy",
    empresa: "Unbounce",
    descripcion: "Genera textos para anuncios, emails y landing pages.",
    categorias: ["marketing"],
    precio: "Gratis / Premium",
    web: "https://unbounce.com",
    nota: 8.9
},
{
    nombre: "GetGenie",
    empresa: "GetGenie",
    descripcion: "Asistente SEO y de copywriting para WordPress.",
    categorias: ["marketing"],
    precio: "Gratis / Premium",
    web: "https://getgenie.ai",
    nota: 8.8
},
{
    nombre: "LongShot AI",
    empresa: "LongShot",
    descripcion: "Genera contenido largo optimizado para SEO.",
    categorias: ["marketing"],
    precio: "Premium",
    web: "https://www.longshot.ai",
    nota: 8.8
},
{
    nombre: "MarketingBlocks",
    empresa: "MarketingBlocks",
    descripcion: "Crea páginas, anuncios, emails y recursos de marketing mediante IA.",
    categorias: ["marketing"],
    precio: "Premium",
    web: "https://marketingblocks.ai",
    nota: 8.9
},
{
    nombre: "Mem AI",
    empresa: "Mem",
    descripcion: "Organiza notas automáticamente y encuentra información mediante IA.",
    categorias: ["productividad"],
    precio: "Gratis / Premium",
    web: "https://mem.ai",
    nota: 9.1
},
{
    nombre: "Taskade",
    empresa: "Taskade",
    descripcion: "Gestiona proyectos, tareas y documentos con funciones de IA.",
    categorias: ["productividad"],
    precio: "Gratis / Premium",
    web: "https://www.taskade.com",
    nota: 9.0
},
{
    nombre: "Motion",
    empresa: "Motion",
    descripcion: "Planifica automáticamente tu agenda y tareas utilizando IA.",
    categorias: ["productividad"],
    precio: "Premium",
    web: "https://www.usemotion.com",
    nota: 9.3
},
{
    nombre: "Reclaim AI",
    empresa: "Reclaim",
    descripcion: "Organiza reuniones y bloquea tiempo en el calendario automáticamente.",
    categorias: ["productividad"],
    precio: "Gratis / Premium",
    web: "https://reclaim.ai",
    nota: 9.1
},
{
    nombre: "Clockwise",
    empresa: "Clockwise",
    descripcion: "Optimiza tu calendario y reorganiza reuniones mediante IA.",
    categorias: ["productividad"],
    precio: "Gratis / Premium",
    web: "https://www.getclockwise.com",
    nota: 9.0
},
{
    nombre: "Fireflies.ai",
    empresa: "Fireflies",
    descripcion: "Graba reuniones, las transcribe y genera resúmenes automáticos.",
    categorias: ["productividad"],
    precio: "Gratis / Premium",
    web: "https://fireflies.ai",
    nota: 9.3
},
{
    nombre: "Fathom",
    empresa: "Fathom",
    descripcion: "Toma notas automáticas durante videollamadas y crea resúmenes.",
    categorias: ["productividad"],
    precio: "Gratis",
    web: "https://fathom.video",
    nota: 9.2
},
{
    nombre: "Otter.ai",
    empresa: "Otter",
    descripcion: "Transcribe reuniones y genera notas automáticamente.",
    categorias: ["productividad"],
    precio: "Gratis / Premium",
    web: "https://otter.ai",
    nota: 9.2
},
{
    nombre: "Supernormal",
    empresa: "Supernormal",
    descripcion: "Genera resúmenes y tareas automáticamente tras una reunión.",
    categorias: ["productividad"],
    precio: "Gratis / Premium",
    web: "https://supernormal.com",
    nota: 8.9
},
{
    nombre: "Tana",
    empresa: "Tana",
    descripcion: "Sistema inteligente de notas y gestión del conocimiento.",
    categorias: ["productividad"],
    precio: "Gratis / Premium",
    web: "https://tana.inc",
    nota: 9.1
},
{
    nombre: "Reflect",
    empresa: "Reflect",
    descripcion: "Aplicación de notas con búsqueda inteligente mediante IA.",
    categorias: ["productividad"],
    precio: "Premium",
    web: "https://reflect.app",
    nota: 8.9
},
{
    nombre: "Read AI",
    empresa: "Read AI",
    descripcion: "Analiza reuniones, mide participación y genera resúmenes.",
    categorias: ["productividad"],
    precio: "Gratis / Premium",
    web: "https://www.read.ai",
    nota: 9.0
},
{
    nombre: "Magical",
    empresa: "Magical",
    descripcion: "Automatiza textos repetitivos y rellena formularios con IA.",
    categorias: ["productividad"],
    precio: "Gratis / Premium",
    web: "https://www.getmagical.com",
    nota: 8.8
},
{
    nombre: "Text Blaze",
    empresa: "Blaze Today",
    descripcion: "Automatiza respuestas y plantillas de texto.",
    categorias: ["productividad"],
    precio: "Gratis / Premium",
    web: "https://blaze.today",
    nota: 8.7
},
{
    nombre: "Bardeen",
    empresa: "Bardeen",
    descripcion: "Automatiza tareas entre aplicaciones utilizando IA.",
    categorias: ["productividad"],
    precio: "Gratis / Premium",
    web: "https://www.bardeen.ai",
    nota: 9.1
},
{
    nombre: "Coda AI",
    empresa: "Coda",
    descripcion: "Genera documentos, tablas y automatizaciones con IA.",
    categorias: ["productividad"],
    precio: "Gratis / Premium",
    web: "https://coda.io",
    nota: 9.0
},
{
    nombre: "ClickUp Brain",
    empresa: "ClickUp",
    descripcion: "Asistente de IA integrado para gestionar proyectos y documentos.",
    categorias: ["productividad"],
    precio: "Premium",
    web: "https://clickup.com/ai",
    nota: 9.2
},
{
    nombre: "Fibery AI",
    empresa: "Fibery",
    descripcion: "Plataforma de gestión del trabajo con funciones inteligentes.",
    categorias: ["productividad"],
    precio: "Gratis / Premium",
    web: "https://fibery.io",
    nota: 8.8
},
{
    nombre: "Airtable AI",
    empresa: "Airtable",
    descripcion: "Automatiza bases de datos y flujos de trabajo mediante IA.",
    categorias: ["productividad"],
    precio: "Gratis / Premium",
    web: "https://www.airtable.com",
    nota: 9.0
},
{
    nombre: "Monday AI",
    empresa: "Monday.com",
    descripcion: "Asistente de IA para gestionar tareas, proyectos y equipos.",
    categorias: ["productividad"],
    precio: "Premium",
    web: "https://monday.com",
    nota: 8.9
},
{
    nombre: "Elicit",
    empresa: "Ought",
    descripcion: "Busca artículos científicos y resume investigaciones utilizando IA.",
    categorias: ["educacion"],
    precio: "Gratis / Premium",
    web: "https://elicit.com",
    nota: 9.4
},
{
    nombre: "Consensus",
    empresa: "Consensus",
    descripcion: "Motor de búsqueda basado en estudios científicos revisados por pares.",
    categorias: ["educacion"],
    precio: "Gratis / Premium",
    web: "https://consensus.app",
    nota: 9.5
},
{
    nombre: "SciSpace",
    empresa: "SciSpace",
    descripcion: "Explica artículos científicos y responde preguntas sobre investigaciones.",
    categorias: ["educacion"],
    precio: "Gratis / Premium",
    web: "https://typeset.io",
    nota: 9.4
},
{
    nombre: "ResearchRabbit",
    empresa: "ResearchRabbit",
    descripcion: "Descubre nuevos artículos científicos relacionados con tus investigaciones.",
    categorias: ["educacion"],
    precio: "Gratis",
    web: "https://www.researchrabbit.ai",
    nota: 9.2
},
{
    nombre: "Connected Papers",
    empresa: "Connected Papers",
    descripcion: "Visualiza conexiones entre publicaciones científicas.",
    categorias: ["educacion"],
    precio: "Gratis / Premium",
    web: "https://www.connectedpapers.com",
    nota: 9.2
},
{
    nombre: "Semantic Scholar",
    empresa: "Allen Institute for AI",
    descripcion: "Buscador académico impulsado por inteligencia artificial.",
    categorias: ["educacion"],
    precio: "Gratis",
    web: "https://www.semanticscholar.org",
    nota: 9.4
},
{
    nombre: "Explainpaper",
    empresa: "Explainpaper",
    descripcion: "Explica artículos científicos complejos de forma sencilla.",
    categorias: ["educacion"],
    precio: "Gratis / Premium",
    web: "https://www.explainpaper.com",
    nota: 9.1
},
{
    nombre: "Scholarcy",
    empresa: "Scholarcy",
    descripcion: "Resume artículos científicos y extrae sus ideas principales.",
    categorias: ["educacion"],
    precio: "Gratis / Premium",
    web: "https://www.scholarcy.com",
    nota: 9.0
},
{
    nombre: "Humata",
    empresa: "Humata",
    descripcion: "Haz preguntas a documentos PDF y obtén respuestas instantáneas.",
    categorias: ["educacion"],
    precio: "Gratis / Premium",
    web: "https://www.humata.ai",
    nota: 9.2
},
{
    nombre: "ChatPDF",
    empresa: "ChatPDF",
    descripcion: "Permite conversar con documentos PDF utilizando IA.",
    categorias: ["educacion"],
    precio: "Gratis / Premium",
    web: "https://www.chatpdf.com",
    nota: 9.3
},
{
    nombre: "NotebookLM",
    empresa: "Google",
    descripcion: "Organiza documentos y genera resúmenes utilizando inteligencia artificial.",
    categorias: ["educacion"],
    precio: "Gratis",
    web: "https://notebooklm.google.com",
    nota: 9.6
},
{
    nombre: "Jenni AI",
    empresa: "Jenni",
    descripcion: "Asistente para redactar trabajos académicos y artículos.",
    categorias: ["educacion"],
    precio: "Gratis / Premium",
    web: "https://jenni.ai",
    nota: 9.0
},
{
    nombre: "Paperpal",
    empresa: "Paperpal",
    descripcion: "Mejora textos académicos y científicos mediante IA.",
    categorias: ["educacion"],
    precio: "Gratis / Premium",
    web: "https://paperpal.com",
    nota: 9.0
},
{
    nombre: "Writefull",
    empresa: "Writefull",
    descripcion: "Corrige y mejora la escritura académica en inglés.",
    categorias: ["educacion"],
    precio: "Gratis / Premium",
    web: "https://www.writefull.com",
    nota: 8.9
},
{
    nombre: "Quizgecko",
    empresa: "Quizgecko",
    descripcion: "Genera cuestionarios y tests automáticamente a partir de un texto.",
    categorias: ["educacion"],
    precio: "Gratis / Premium",
    web: "https://quizgecko.com",
    nota: 8.9
},
{
    nombre: "Mindgrasp",
    empresa: "Mindgrasp",
    descripcion: "Resume vídeos, PDFs y apuntes para facilitar el estudio.",
    categorias: ["educacion"],
    precio: "Gratis / Premium",
    web: "https://mindgrasp.ai",
    nota: 9.1
},
{
    nombre: "Studyable",
    empresa: "Studyable",
    descripcion: "Ayuda a resolver ejercicios y comprender conceptos académicos.",
    categorias: ["educacion"],
    precio: "Gratis / Premium",
    web: "https://studyable.app",
    nota: 8.8
},
{
    nombre: "Knowt",
    empresa: "Knowt",
    descripcion: "Genera tarjetas de estudio y tests mediante inteligencia artificial.",
    categorias: ["educacion"],
    precio: "Gratis",
    web: "https://knowt.com",
    nota: 8.9
},
{
    nombre: "Gizmo",
    empresa: "Gizmo",
    descripcion: "Crea flashcards inteligentes para memorizar contenidos.",
    categorias: ["educacion"],
    precio: "Gratis / Premium",
    web: "https://gizmo.ai",
    nota: 8.8
},
{
    nombre: "Tutor AI",
    empresa: "Tutor AI",
    descripcion: "Genera cursos y explicaciones personalizadas sobre cualquier tema.",
    categorias: ["educacion"],
    precio: "Gratis / Premium",
    web: "https://tutorai.me",
    nota: 8.8
}
];