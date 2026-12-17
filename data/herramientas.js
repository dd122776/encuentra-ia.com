
let herramientas = [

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

herramientas.push(
{nombre:"Notion AI",empresa:"Notion",descripcion:"Asistente para escribir, resumir y organizar trabajo dentro de Notion.",categorias:["productividad","texto"],precio:"Gratis / Premium",web:"https://www.notion.so/product/ai",nota:9.1},
{nombre:"Grammarly",empresa:"Grammarly",descripcion:"Revisa textos y propone mejoras de gramática, claridad y tono.",categorias:["texto","productividad"],precio:"Gratis / Premium",web:"https://www.grammarly.com",nota:9.1},
{nombre:"QuillBot",empresa:"QuillBot",descripcion:"Parafrasea, resume y revisa textos para hacerlos más claros.",categorias:["texto","educacion"],precio:"Gratis / Premium",web:"https://quillbot.com",nota:8.9},
{nombre:"Writesonic",empresa:"Writesonic",descripcion:"Ayuda a crear artículos, anuncios y textos para marketing.",categorias:["texto","marketing"],precio:"Gratis / Premium",web:"https://writesonic.com",nota:8.9},
{nombre:"Copy.ai",empresa:"Copy.ai",descripcion:"Genera borradores para ventas, redes sociales y contenido comercial.",categorias:["texto","marketing"],precio:"Gratis / Premium",web:"https://www.copy.ai",nota:8.8},
{nombre:"Rytr",empresa:"Rytr",descripcion:"Asistente sencillo para redactar textos cortos y borradores.",categorias:["texto"],precio:"Gratis / Premium",web:"https://rytr.me",nota:8.6},
{nombre:"Sudowrite",empresa:"Sudowrite",descripcion:"Herramienta de escritura creativa para historias y ficción.",categorias:["texto"],precio:"Pago",web:"https://www.sudowrite.com",nota:8.6},
{nombre:"Wordtune",empresa:"AI21 Labs",descripcion:"Reescribe frases y ayuda a ajustar el tono de un texto.",categorias:["texto"],precio:"Gratis / Premium",web:"https://www.wordtune.com",nota:8.7},
{nombre:"DeepL",empresa:"DeepL",descripcion:"Traduce textos y documentos entre distintos idiomas.",categorias:["texto","productividad"],precio:"Gratis / Premium",web:"https://www.deepl.com",nota:9.3},
{nombre:"Reverso",empresa:"Reverso",descripcion:"Traduce y corrige textos con ejemplos de uso.",categorias:["texto","educacion"],precio:"Gratis / Premium",web:"https://www.reverso.net",nota:8.4},
{nombre:"Gamma",empresa:"Gamma",descripcion:"Crea presentaciones, documentos y páginas a partir de una idea.",categorias:["productividad","diseno"],precio:"Gratis / Premium",web:"https://gamma.app",nota:9.0},
{nombre:"Tome",empresa:"Tome",descripcion:"Genera presentaciones visuales a partir de un texto.",categorias:["productividad","diseno"],precio:"Gratis / Premium",web:"https://tome.app",nota:8.5},
{nombre:"Beautiful.ai",empresa:"Beautiful.ai",descripcion:"Ayuda a diseñar presentaciones con plantillas inteligentes.",categorias:["productividad","diseno"],precio:"Pago",web:"https://www.beautiful.ai",nota:8.7},
{nombre:"SlidesAI",empresa:"SlidesAI",descripcion:"Convierte texto en diapositivas para Google Slides.",categorias:["productividad","educacion"],precio:"Gratis / Premium",web:"https://www.slidesai.io",nota:8.5},
{nombre:"Otio",empresa:"Otio",descripcion:"Organiza fuentes y ayuda a investigar y redactar.",categorias:["investigacion","texto"],precio:"Gratis / Premium",web:"https://otio.ai",nota:8.5},
{nombre:"Scite",empresa:"Scite",descripcion:"Busca artículos científicos y muestra cómo han sido citados.",categorias:["investigacion","educacion"],precio:"Pago",web:"https://scite.ai",nota:8.8},
{nombre:"Litmaps",empresa:"Litmaps",descripcion:"Ayuda a descubrir conexiones entre artículos científicos.",categorias:["investigacion","educacion"],precio:"Gratis / Premium",web:"https://www.litmaps.com",nota:8.4},
{nombre:"Iris.ai",empresa:"Iris.ai",descripcion:"Herramienta para explorar y organizar investigación científica.",categorias:["investigacion"],precio:"Premium",web:"https://iris.ai",nota:8.2},
{nombre:"Noisli AI",empresa:"Noisli",descripcion:"Crea ambientes de sonido para concentración y trabajo.",categorias:["productividad","audio"],precio:"Premium",web:"https://www.noisli.com",nota:8.1},
{nombre:"Khanmigo",empresa:"Khan Academy",descripcion:"Tutor de IA para aprender con preguntas y explicaciones.",categorias:["educacion"],precio:"Premium",web:"https://www.khanacademy.org/khan-labs",nota:8.9},
{nombre:"Duolingo Max",empresa:"Duolingo",descripcion:"Funciones de IA para practicar idiomas y explicar errores.",categorias:["educacion","texto"],precio:"Premium",web:"https://www.duolingo.com",nota:8.7},
{nombre:"Photomath",empresa:"Google",descripcion:"Explica ejercicios de matemáticas paso a paso.",categorias:["educacion"],precio:"Gratis / Premium",web:"https://photomath.com",nota:8.8},
{nombre:"Wolfram Alpha",empresa:"Wolfram Research",descripcion:"Resuelve consultas matemáticas, científicas y de datos.",categorias:["educacion","investigacion"],precio:"Gratis / Premium",web:"https://www.wolframalpha.com",nota:9.0},
{nombre:"Miro AI",empresa:"Miro",descripcion:"Asistente para generar ideas y resumir tableros colaborativos.",categorias:["productividad"],precio:"Gratis / Premium",web:"https://miro.com/ai",nota:8.7},
{nombre:"FigJam AI",empresa:"Figma",descripcion:"Ayuda a resumir notas y generar ideas en pizarras.",categorias:["productividad","diseno"],precio:"Gratis / Premium",web:"https://www.figma.com/figjam",nota:8.6},
{nombre:"Zapier AI",empresa:"Zapier",descripcion:"Crea automatizaciones conectando aplicaciones con lenguaje natural.",categorias:["productividad"],precio:"Gratis / Premium",web:"https://zapier.com/ai",nota:8.9},
{nombre:"Make",empresa:"Make",descripcion:"Automatiza flujos entre aplicaciones y servicios online.",categorias:["productividad"],precio:"Gratis / Premium",web:"https://www.make.com",nota:8.8},
{nombre:"n8n",empresa:"n8n",descripcion:"Plataforma para construir automatizaciones y flujos con IA.",categorias:["productividad","programacion"],precio:"Gratis / Premium",web:"https://n8n.io",nota:8.8},
{nombre:"Lindy",empresa:"Lindy",descripcion:"Crea asistentes para automatizar tareas de oficina.",categorias:["productividad"],precio:"Gratis / Premium",web:"https://www.lindy.ai",nota:8.4},
{nombre:"Bardeen",empresa:"Bardeen",descripcion:"Automatiza tareas repetitivas entre herramientas web.",categorias:["productividad"],precio:"Gratis / Premium",web:"https://www.bardeen.ai",nota:8.5},
{nombre:"Webflow AI",empresa:"Webflow",descripcion:"Ayuda a crear contenido y estructuras para sitios web.",categorias:["diseno","programacion"],precio:"Premium",web:"https://webflow.com/ai",nota:8.6},
{nombre:"Framer AI",empresa:"Framer",descripcion:"Genera una primera web a partir de una descripción.",categorias:["diseno","programacion"],precio:"Gratis / Premium",web:"https://www.framer.com/ai",nota:8.9},
{nombre:"Durable",empresa:"Durable",descripcion:"Crea una web básica para pequeños negocios con IA.",categorias:["diseno","marketing"],precio:"Gratis / Premium",web:"https://durable.co",nota:8.5},
{nombre:"Uizard",empresa:"Uizard",descripcion:"Convierte ideas y bocetos en pantallas de aplicaciones.",categorias:["diseno"],precio:"Gratis / Premium",web:"https://uizard.io",nota:8.6},
{nombre:"Galileo AI",empresa:"Galileo AI",descripcion:"Genera interfaces de aplicación a partir de instrucciones.",categorias:["diseno"],precio:"Premium",web:"https://www.usegalileo.ai",nota:8.4},
{nombre:"Luma AI",empresa:"Luma AI",descripcion:"Crea recursos visuales y modelos 3D con inteligencia artificial.",categorias:["imagenes","video"],precio:"Gratis / Premium",web:"https://lumalabs.ai",nota:8.8},
{nombre:"Kaiber",empresa:"Kaiber",descripcion:"Convierte imágenes e ideas en vídeos con estilos creativos.",categorias:["video","imagenes"],precio:"Gratis / Premium",web:"https://www.kaiber.ai",nota:8.5},
{nombre:"Sora",empresa:"OpenAI",descripcion:"Modelo de generación de vídeo a partir de texto e imágenes.",categorias:["video"],precio:"Premium",web:"https://openai.com/sora",nota:9.3},
{nombre:"Veo",empresa:"Google",descripcion:"Modelo de Google para generar clips de vídeo con IA.",categorias:["video"],precio:"Premium",web:"https://deepmind.google/models/veo",nota:9.0},
{nombre:"Veed",empresa:"Veed",descripcion:"Editor online para vídeo, subtítulos y contenido social.",categorias:["video"],precio:"Gratis / Premium",web:"https://www.veed.io",nota:8.5},
{nombre:"Riverside",empresa:"Riverside",descripcion:"Graba y edita podcasts y entrevistas con ayuda de IA.",categorias:["audio","video"],precio:"Gratis / Premium",web:"https://riverside.fm",nota:8.7},
{nombre:"Podcastle",empresa:"Podcastle",descripcion:"Crea y edita podcasts con herramientas de IA.",categorias:["audio"],precio:"Gratis / Premium",web:"https://podcastle.ai",nota:8.5},
{nombre:"Scribe",empresa:"Scribe",descripcion:"Convierte procesos en guías paso a paso automáticamente.",categorias:["productividad"],precio:"Gratis / Premium",web:"https://scribehow.com",nota:8.5},
{nombre:"Pictory",empresa:"Pictory",descripcion:"Convierte textos largos en vídeos cortos y resumidos.",categorias:["video","marketing"],precio:"Premium",web:"https://pictory.ai",nota:8.4},
{nombre:"InVideo",empresa:"InVideo",descripcion:"Crea vídeos de marketing a partir de una idea o guion.",categorias:["video","marketing"],precio:"Gratis / Premium",web:"https://invideo.io",nota:8.5},
{nombre:"Meta AI",empresa:"Meta",descripcion:"Asistente de IA integrado en productos de Meta.",categorias:["texto","productividad"],precio:"Gratis",web:"https://www.meta.ai",nota:8.7},
{nombre:"Microsoft Copilot",empresa:"Microsoft",descripcion:"Asistente de IA para buscar, escribir y trabajar con Microsoft.",categorias:["texto","productividad"],precio:"Gratis / Premium",web:"https://copilot.microsoft.com",nota:8.9},
{nombre:"Mistral Le Chat",empresa:"Mistral AI",descripcion:"Asistente conversacional de Mistral para tareas de texto.",categorias:["texto"],precio:"Gratis / Premium",web:"https://chat.mistral.ai",nota:8.6},
{nombre:"Qwen Chat",empresa:"Alibaba",descripcion:"Asistente de IA para conversar, escribir y programar.",categorias:["texto","programacion"],precio:"Gratis",web:"https://chat.qwen.ai",nota:8.5},
{nombre:"Grok",empresa:"xAI",descripcion:"Asistente conversacional de xAI para preguntas y análisis.",categorias:["texto"],precio:"Gratis / Premium",web:"https://grok.com",nota:8.6}
);

herramientas.push(...[
    ["AIPRM","AIPRM","texto","https://www.aiprm.com"], ["Monica","Monica","productividad","https://monica.im"], ["Sider","Sider","productividad","https://sider.ai"], ["Merlin","Merlin","productividad","https://www.getmerlin.in"],
    ["HARPA AI","HARPA","productividad","https://harpa.ai"], ["HyperWrite","HyperWrite","texto","https://hyperwriteai.com"], ["TextCortex","TextCortex","texto","https://textcortex.com"], ["Writer","Writer","texto","https://writer.com"],
    ["ProWritingAid","ProWritingAid","texto","https://prowritingaid.com"], ["LanguageTool","LanguageTool","texto","https://languagetool.org"], ["INK","INK","marketing","https://inkforall.com"], ["Koala","Koala","marketing","https://koala.sh"],
    ["SEOWriting","SEOWriting","marketing","https://seowriting.ai"], ["HIX.AI","HIX.AI","texto","https://hix.ai"], ["Kagi","Kagi","investigacion","https://kagi.com"], ["Andi","Andi Search","investigacion","https://andisearch.com"],
    ["Genspark","Genspark","investigacion","https://www.genspark.ai"], ["Exa","Exa","investigacion","https://exa.ai"], ["Tavily","Tavily","investigacion","https://tavily.com"], ["Wix AI","Wix","diseno","https://www.wix.com"],
    ["Elementor AI","Elementor","diseno","https://elementor.com"], ["GitLab Duo","GitLab","programacion","https://about.gitlab.com/gitlab-duo"], ["JetBrains AI Assistant","JetBrains","programacion","https://www.jetbrains.com/ai"], ["Cline","Cline","programacion","https://cline.bot"],
    ["Roo Code","Roo Code","programacion","https://roocode.com"], ["v0","Vercel","programacion","https://v0.dev"], ["Devin","Cognition","programacion","https://devin.ai"], ["Auphonic","Auphonic","audio","https://auphonic.com"],
    ["LOVO","LOVO","audio","https://lovo.ai"], ["Deepgram","Deepgram","audio","https://deepgram.com"], ["Speechmatics","Speechmatics","audio","https://www.speechmatics.com"], ["Happy Scribe","Happy Scribe","audio","https://www.happyscribe.com"],
    ["Granola","Granola","productividad","https://www.granola.ai"], ["tl;dv","tl;dv","productividad","https://tldv.io"], ["MeetGeek","MeetGeek","productividad","https://meetgeek.ai"], ["Fellow","Fellow","productividad","https://fellow.app"],
    ["Superhuman","Superhuman","productividad","https://superhuman.com"], ["Shortwave","Shortwave","productividad","https://www.shortwave.com"], ["Sana AI","Sana","productividad","https://sana.ai"], ["MagicSchool","MagicSchool","educacion","https://www.magicschool.ai"]
].map(([nombre, empresa, categoria, web]) => ({
    nombre, empresa, categorias:[categoria], web, precio:"Gratis / Premium", nota:8.5,
    descripcion:`${nombre} es una herramienta de inteligencia artificial para ${categoria}. Ayuda a realizar tareas de forma más rápida con funciones guiadas y automatizadas.`
})));

herramientas.push(...[
    ["Adobe Express","Adobe","diseno","https://www.adobe.com/express"], ["Topaz Photo AI","Topaz Labs","imagenes","https://www.topazlabs.com/topaz-photo-ai"], ["Magnific","Magnific AI","imagenes","https://magnific.ai"], ["Remove.bg","Kaleido","imagenes","https://www.remove.bg"],
    ["PhotoRoom","PhotoRoom","imagenes","https://www.photoroom.com"], ["Remini","Bending Spoons","imagenes","https://remini.ai"], ["Let's Enhance","Let's Enhance","imagenes","https://letsenhance.io"], ["Meshy","Meshy","diseno","https://www.meshy.ai"],
    ["Tripo AI","Tripo","diseno","https://www.tripo3d.ai"], ["Spline AI","Spline","diseno","https://spline.design"], ["Higgsfield","Higgsfield AI","video","https://higgsfield.ai"], ["Captions","Captions","video","https://www.captions.ai"],
    ["Filmora AI","Wondershare","video","https://filmora.wondershare.com"], ["Wisecut","Wisecut","video","https://www.wisecut.video"], ["Munch","Munch","video","https://www.getmunch.com"], ["Vidyo.ai","Vidyo.ai","video","https://vidyo.ai"],
    ["Mureka","Mureka","audio","https://www.mureka.ai"], ["Soundful","Soundful","audio","https://soundful.com"], ["Loudly","Loudly","audio","https://www.loudly.com"], ["Musicfy","Musicfy","audio","https://musicfy.lol"],
    ["AudioShake","AudioShake","audio","https://www.audioshake.ai"], ["NaturalReader","NaturalReader","audio","https://www.naturalreaders.com"], ["TTSMaker","TTSMaker","audio","https://ttsmaker.com"], ["Zed AI","Zed Industries","programacion","https://zed.dev"],
    ["Augment Code","Augment","programacion","https://www.augmentcode.com"], ["Supermaven","Supermaven","programacion","https://supermaven.com"], ["PearAI","PearAI","programacion","https://trypear.ai"], ["Trae","ByteDance","programacion","https://www.trae.ai"],
    ["Kiro","Amazon Web Services","programacion","https://kiro.dev"], ["Firebase Studio","Google","programacion","https://firebase.studio"], ["Sunsama","Sunsama","productividad","https://www.sunsama.com"], ["Akiflow","Akiflow","productividad","https://akiflow.com"],
    ["Routine","Routine","productividad","https://routine.co"], ["BeforeSunset AI","BeforeSunset AI","productividad","https://www.beforesunset.ai"], ["Todoist Assist","Doist","productividad","https://todoist.com"], ["Asana AI","Asana","productividad","https://asana.com"],
    ["Slack AI","Slack","productividad","https://slack.com"], ["Zoom AI Companion","Zoom","productividad","https://www.zoom.com"], ["Google Workspace with Gemini","Google","productividad","https://workspace.google.com/gemini"], ["Microsoft 365 Copilot","Microsoft","productividad","https://www.microsoft.com/microsoft-365/copilot"],
    ["HubSpot AI","HubSpot","marketing","https://www.hubspot.com"], ["Salesforce Einstein","Salesforce","marketing","https://www.salesforce.com/einstein"], ["Gong","Gong","marketing","https://www.gong.io"], ["Lavender","Lavender","marketing","https://www.lavender.ai"],
    ["Clay","Clay","marketing","https://www.clay.com"], ["Apollo AI","Apollo","marketing","https://www.apollo.io"], ["MagicSlides","MagicSlides","educacion","https://www.magicslides.app"], ["Brisk Teaching","Brisk","educacion","https://www.briskteaching.com"],
    ["QuestionWell","QuestionWell","educacion","https://www.questionwell.org"], ["GPTZero","GPTZero","educacion","https://gptzero.me"]
].map(([nombre, empresa, categoria, web]) => ({
    nombre, empresa, categorias:[categoria], web, precio:"Gratis / Premium", nota:8.4,
    descripcion:`${nombre} es una herramienta de inteligencia artificial para ${categoria}. Permite ahorrar tiempo con funciones asistidas, crear resultados más rápido y adaptar el trabajo a una necesidad concreta.`
})));

// Descripciones revisadas (diciembre de 2026) para las herramientas que tenían texto genérico.
const DESCRIPCIONES_REVISADAS = {
    "AIPRM": "Extensión con miles de plantillas de prompts para ChatGPT, organizadas por tarea: SEO, marketing, ventas y más.",
    "Monica": "Extensión de navegador con un asistente de IA en barra lateral que usa varios modelos para resumir, traducir y escribir.",
    "Sider": "Barra lateral de IA para el navegador: chatea con varios modelos y resume páginas, PDF y vídeos.",
    "Merlin": "Extensión de navegador que lleva un asistente de IA a cualquier web para resumir, escribir y responder.",
    "HARPA AI": "Extensión de Chrome que combina chat de IA y automatización web: resume, extrae datos y vigila precios.",
    "HyperWrite": "Asistente de escritura con IA que autocompleta, reescribe y redacta textos desde el navegador.",
    "TextCortex": "Asistente de escritura y conocimiento con IA para equipos, con extensión para usarlo en cualquier web.",
    "Writer": "Plataforma de IA generativa para empresas: agentes y apps conectadas a los datos y la marca de la compañía.",
    "ProWritingAid": "Corrector de estilo y gramática en inglés con informes detallados, muy usado por escritores.",
    "LanguageTool": "Corrector ortográfico, gramatical y de estilo en español y más de 30 idiomas, con extensión para navegador.",
    "INK": "Herramienta de redacción con IA orientada a SEO que ayuda a optimizar textos para buscadores.",
    "Koala": "Redactor de artículos de blog con IA orientado a SEO, con datos de búsqueda en tiempo real.",
    "SEOWriting": "Generador de artículos SEO con IA que crea y publica entradas en WordPress de forma masiva.",
    "HIX.AI": "Plataforma de escritura con IA con chat y más de un centenar de plantillas para artículos, correos y anuncios.",
    "Kagi": "Buscador de pago sin anuncios ni rastreo, con resultados personalizables y asistente de IA.",
    "Andi": "Buscador conversacional con IA que responde con resúmenes y enlaces, sin anuncios.",
    "Genspark": "Buscador y agente de IA que crea páginas de respuesta, presentaciones y tareas completas a partir de una pregunta.",
    "Exa": "Buscador con API diseñado para agentes de IA: encuentra páginas por significado y devuelve su contenido.",
    "Tavily": "API de búsqueda web pensada para agentes y aplicaciones de IA que necesitan información actualizada.",
    "Wix AI": "Funciones de IA de Wix para crear una web completa, textos e imágenes a partir de una descripción.",
    "Elementor AI": "Asistente de IA dentro de Elementor para WordPress: genera textos, imágenes, código y secciones.",
    "GitLab Duo": "Asistente de IA de GitLab para escribir, revisar y explicar código y resolver vulnerabilidades.",
    "JetBrains AI Assistant": "IA integrada en IntelliJ, PyCharm y demás IDE de JetBrains para completar, explicar y refactorizar código.",
    "Cline": "Agente de programación de código abierto para VS Code que edita archivos y ejecuta comandos con tu permiso.",
    "Roo Code": "Agente de programación de código abierto para VS Code con modos especializados y personalizables.",
    "v0": "Generador de interfaces y aplicaciones web de Vercel: describe lo que quieres y crea el código en React.",
    "Devin": "Ingeniero de software autónomo de Cognition que planifica, programa y abre pull requests por sí mismo.",
    "Auphonic": "Mejora automáticamente el sonido de pódcast y vídeos: iguala volúmenes, quita ruido y ajusta la sonoridad.",
    "LOVO": "Plataforma de voces con IA (Genny) para locuciones con cientos de voces, clonación y editor de vídeo.",
    "Deepgram": "API de voz con IA para desarrolladores: transcripción en tiempo real, texto a voz y agentes de voz.",
    "Speechmatics": "API de reconocimiento de voz de alta precisión en más de 50 idiomas, para empresas y desarrolladores.",
    "Happy Scribe": "Transcripción y subtítulos en más de 100 idiomas, automáticos o revisados por profesionales.",
    "Granola": "Bloc de notas con IA para reuniones que no envía bots: completa y ordena tus notas al terminar.",
    "tl;dv": "Graba, transcribe y resume reuniones de Zoom, Meet y Teams, con integración con CRM.",
    "MeetGeek": "Asistente de reuniones que graba, transcribe y genera resúmenes y tareas automáticamente.",
    "Fellow": "Gestor de reuniones con IA: agendas colaborativas, notas automáticas y seguimiento de tareas.",
    "Superhuman": "Cliente de correo premium y muy rápido con IA que redacta respuestas y prioriza la bandeja.",
    "Shortwave": "Cliente de Gmail con IA que resume hilos, redacta respuestas y busca en tu correo con lenguaje natural.",
    "Sana AI": "Asistente de IA para empresas que busca en el conocimiento interno y automatiza tareas de oficina.",
    "MagicSchool": "Plataforma de IA para docentes con decenas de herramientas: rúbricas, exámenes, programaciones y más.",
    "Adobe Express": "Editor de diseño online de Adobe con plantillas e IA Firefly para crear posts, vídeos y carteles.",
    "Topaz Photo AI": "Software que mejora fotos con IA: reduce ruido, enfoca y aumenta la resolución.",
    "Magnific": "Amplía y mejora imágenes con IA añadiendo detalle realista al aumentar la resolución.",
    "Remove.bg": "Elimina el fondo de cualquier foto automáticamente en segundos.",
    "PhotoRoom": "App para crear fotos de producto profesionales: quita fondos y genera escenarios con IA.",
    "Remini": "App que restaura fotos antiguas, borrosas o pixeladas y mejora retratos con IA.",
    "Let's Enhance": "Aumenta la resolución y mejora la calidad de imágenes para imprimir o publicar.",
    "Meshy": "Genera modelos 3D con texturas a partir de texto o imágenes, para juegos e impresión 3D.",
    "Tripo AI": "Crea modelos 3D a partir de una imagen o una descripción en segundos.",
    "Spline AI": "Herramienta de diseño 3D en el navegador con IA para crear escenas y objetos interactivos.",
    "Higgsfield": "Plataforma de vídeo con IA centrada en movimientos de cámara cinematográficos y efectos.",
    "Captions": "App de vídeo con IA para subtítulos automáticos, edición y avatares, pensada para redes.",
    "Filmora AI": "Editor de vídeo de Wondershare con funciones de IA: subtítulos, recortes inteligentes y efectos.",
    "Wisecut": "Edita vídeos automáticamente: quita silencios, añade subtítulos y música de fondo.",
    "Munch": "Extrae los mejores clips de vídeos largos y los adapta a TikTok, Reels y Shorts.",
    "Vidyo.ai": "Convierte vídeos largos en clips cortos para redes con subtítulos y reencuadre automático (ahora quso.ai).",
    "Mureka": "Generador de canciones con IA que crea música con voz y letra a partir de una idea.",
    "Soundful": "Genera música instrumental libre de derechos con IA para vídeos, streams y pódcast.",
    "Loudly": "Generador de música con IA y biblioteca de pistas libres de derechos para creadores.",
    "Musicfy": "Transforma voces con IA y crea versiones de canciones con otras voces.",
    "AudioShake": "Separa canciones en pistas (voz, batería, bajo…) con IA, usado por sellos y estudios.",
    "NaturalReader": "Lee en voz alta textos, PDF y páginas web con voces naturales.",
    "TTSMaker": "Conversor de texto a voz gratuito online con muchas voces e idiomas.",
    "Zed AI": "Editor de código muy rápido con IA integrada y edición colaborativa en tiempo real.",
    "Augment Code": "Asistente y agente de programación que entiende bases de código grandes de empresa.",
    "Supermaven": "Autocompletado de código muy rápido; cerró en 2025 y se integró en Cursor.",
    "PearAI": "Editor de código de código abierto con IA integrada, basado en VS Code.",
    "Trae": "Editor de código con IA de ByteDance, con agente que construye proyectos a partir de instrucciones.",
    "Kiro": "Entorno de desarrollo con IA de AWS que trabaja a partir de especificaciones y sustituye a Amazon Q Developer.",
    "Firebase Studio": "Entorno de Google en el navegador para crear y desplegar apps completas con ayuda de Gemini.",
    "Sunsama": "Planificador diario que une tareas y calendario para organizar tu jornada con calma.",
    "Akiflow": "Bandeja única de tareas de todas tus apps con planificación en el calendario y asistente de IA.",
    "Routine": "App de productividad que combina tareas, notas y calendario en un mismo espacio.",
    "BeforeSunset AI": "Planificador diario con IA que organiza tus tareas en bloques de tiempo.",
    "Todoist Assist": "Funciones de IA de Todoist para dividir tareas, sugerir pasos y organizar proyectos.",
    "Asana AI": "IA de Asana para resumir proyectos, crear tareas y automatizar flujos de trabajo en equipo.",
    "Slack AI": "IA de Slack que resume canales e hilos y responde preguntas con la información de tu espacio.",
    "Zoom AI Companion": "Asistente de IA incluido en Zoom: resúmenes de reuniones, notas y redacción de mensajes.",
    "Google Workspace with Gemini": "Gemini dentro de Gmail, Docs, Hojas de cálculo y Meet para empresas.",
    "Microsoft 365 Copilot": "Copilot para empresas en Word, Excel, PowerPoint, Outlook y Teams con datos de la organización.",
    "HubSpot AI": "Funciones de IA del CRM HubSpot para contenido, correos, atención al cliente y ventas.",
    "Salesforce Einstein": "IA de Salesforce para predicciones, agentes y automatización en ventas y servicio.",
    "Gong": "Analiza llamadas de ventas con IA para detectar oportunidades, riesgos y mejores prácticas.",
    "Lavender": "Asistente de IA que te ayuda a escribir correos de venta que consiguen más respuestas.",
    "Clay": "Plataforma para enriquecer datos de empresas y contactos y automatizar la prospección con IA.",
    "Apollo AI": "Base de datos de contactos B2B con IA para encontrar clientes y automatizar secuencias de correo.",
    "MagicSlides": "Crea presentaciones de Google Slides o PowerPoint a partir de un tema, texto o PDF.",
    "Brisk Teaching": "Extensión de Chrome para docentes que crea materiales y da feedback a trabajos con IA.",
    "QuestionWell": "Genera preguntas y cuestionarios a partir de un texto para usar en clase.",
    "GPTZero": "Detector de textos generados por IA usado en educación, con informes por frases."
};
herramientas.forEach(h => { if(h && DESCRIPCIONES_REVISADAS[h.nombre]) h.descripcion = DESCRIPCIONES_REVISADAS[h.nombre]; });

// Herramientas añadidas en diciembre de 2026
herramientas.push(
{"nombre":"Claude Code","empresa":"Anthropic","descripcion":"Agente de programación de Anthropic que trabaja en tu terminal o editor y hace cambios en todo el proyecto.","categorias":["programacion"],"etiquetas":["codigo","programar","agente","terminal"],"precio":"Incluido en Claude Pro / Max","web":"https://www.claude.com/product/claude-code","nota":9.4},
{"nombre":"OpenAI Codex","empresa":"OpenAI","descripcion":"Agente de programación de OpenAI que resuelve tareas de código en la nube, en la terminal o en tu editor.","categorias":["programacion"],"etiquetas":["codigo","programar","agente","terminal"],"precio":"Incluido en ChatGPT de pago","web":"https://openai.com/codex/","nota":9.2},
{"nombre":"Gemini CLI","empresa":"Google","descripcion":"Agente de código abierto de Google que lleva Gemini a la terminal, con uso gratuito generoso.","categorias":["programacion"],"etiquetas":["codigo","programar","agente","terminal","gratis"],"precio":"Gratis","web":"https://github.com/google-gemini/gemini-cli","nota":8.8},
{"nombre":"Manus","empresa":"Manus","descripcion":"Agente de IA que completa tareas enteras por sí solo: investiga, crea documentos, webs y análisis.","categorias":["productividad","investigacion"],"etiquetas":["agente","investigacion","automatizar","informes"],"precio":"Gratis / Premium","web":"https://manus.im","nota":8.7},
{"nombre":"Kimi","empresa":"Moonshot AI","descripcion":"Asistente de IA de Moonshot AI, potente en razonamiento, programación y documentos largos.","categorias":["texto","programacion"],"etiquetas":["chat","ia","escribir","programar","pdf"],"precio":"Gratis / Premium","web":"https://www.kimi.com","nota":8.6},
{"nombre":"ChatGPT Atlas","empresa":"OpenAI","descripcion":"Navegador web de OpenAI con ChatGPT integrado y modo agente para hacer tareas en webs.","categorias":["productividad"],"etiquetas":["navegador","agente","resumir","buscar"],"precio":"Gratis","web":"https://chatgpt.com/atlas","nota":8.7},
{"nombre":"Perplexity Comet","empresa":"Perplexity","descripcion":"Navegador con IA de Perplexity que entiende tus pestañas, responde con fuentes y automatiza tareas.","categorias":["productividad","investigacion"],"etiquetas":["navegador","agente","buscar","resumir"],"precio":"Gratis","web":"https://www.perplexity.ai/comet","nota":8.6},
{"nombre":"Google AI Studio","empresa":"Google","descripcion":"Plataforma gratuita de Google para probar Gemini, conseguir claves de API y crear prototipos de apps.","categorias":["programacion"],"etiquetas":["api","gemini","prototipos","programar","gratis"],"precio":"Gratis","web":"https://aistudio.google.com","nota":9},
{"nombre":"Google Stitch","empresa":"Google","descripcion":"Diseña pantallas de apps y webs a partir de texto o bocetos y genera su código; sucesora de Galileo AI.","categorias":["diseno"],"etiquetas":["interfaces","ui","figma","prototipos"],"precio":"Gratis","web":"https://stitch.withgoogle.com","nota":8.6},
{"nombre":"Napkin AI","empresa":"Napkin AI","descripcion":"Convierte textos en diagramas e infografías editables para presentaciones, informes y redes.","categorias":["diseno","productividad"],"etiquetas":["diagramas","infografias","presentaciones"],"precio":"Gratis / Premium","web":"https://www.napkin.ai","nota":8.6},
{"nombre":"Nano Banana","empresa":"Google","descripcion":"Modelo de imágenes de Gemini para crear y editar fotos con instrucciones manteniendo la coherencia.","categorias":["imagenes"],"etiquetas":["imagenes","editar fotos","gemini","generar imagenes"],"precio":"Gratis / Google AI","web":"https://deepmind.google/models/gemini-image/","nota":9.1}
);

const nombresVistos = new Set();
const websVistas = new Set();

herramientas = herramientas.filter(herramienta => {
    if(!herramienta) return false;
    const nombre = String(herramienta.nombre || "").toLowerCase().trim();
    const web = String(herramienta.web || "").toLowerCase().trim();
    if(nombresVistos.has(nombre) || (web && websVistas.has(web))) return false;
    nombresVistos.add(nombre);
    if(web) websVistas.add(web);
    return true;
});
