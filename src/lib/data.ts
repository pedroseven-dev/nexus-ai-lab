export type Category = "Assistentes" | "Pesquisa" | "Código" | "Agentes" | "Mídia" | "Produtividade";

export interface Tool {
  id: string;
  name: string;
  maker: string;
  category: Category;
  url: string;
  summary: string;
  modalities: string[];
  idealFor: string;
  attention: string;
  openSource: "Sim" | "Não" | "Parcial";
  autonomy: "Baixa" | "Média" | "Alta";
  learning: "Baixa" | "Média" | "Alta";
}

export const CATEGORIES: Category[] = ["Assistentes", "Pesquisa", "Código", "Agentes", "Mídia", "Produtividade"];

export const TOOLS: Tool[] = [
  { id: "chatgpt", name: "ChatGPT", maker: "OpenAI", category: "Assistentes", url: "https://chatgpt.com", summary: "Assistente conversacional de uso geral com texto, imagem, voz e ferramentas integradas.", modalities: ["Texto", "Imagem", "Voz"], idealFor: "Tarefas gerais, escrita, análise e ideação.", attention: "Revise fatos e fontes em temas sensíveis.", openSource: "Não", autonomy: "Média", learning: "Baixa" },
  { id: "claude", name: "Claude", maker: "Anthropic", category: "Assistentes", url: "https://claude.ai", summary: "Assistente focado em raciocínio, escrita longa e análise de documentos.", modalities: ["Texto", "Imagem"], idealFor: "Documentos extensos, escrita e código.", attention: "Recursos variam por plano; confira no site oficial.", openSource: "Não", autonomy: "Média", learning: "Baixa" },
  { id: "gemini", name: "Gemini", maker: "Google", category: "Assistentes", url: "https://gemini.google.com", summary: "Assistente multimodal integrado ao ecossistema Google.", modalities: ["Texto", "Imagem", "Voz", "Vídeo"], idealFor: "Quem já usa Gmail, Docs e Drive.", attention: "Integrações dependem da conta e da região.", openSource: "Não", autonomy: "Média", learning: "Baixa" },
  { id: "perplexity", name: "Perplexity", maker: "Perplexity AI", category: "Pesquisa", url: "https://www.perplexity.ai", summary: "Motor de respostas que cita fontes da web em cada resposta.", modalities: ["Texto"], idealFor: "Pesquisa rápida com referências.", attention: "Sempre abra as fontes citadas para validar.", openSource: "Não", autonomy: "Média", learning: "Baixa" },
  { id: "notebooklm", name: "NotebookLM", maker: "Google", category: "Pesquisa", url: "https://notebooklm.google.com", summary: "Caderno de pesquisa que responde com base nos documentos que você envia.", modalities: ["Texto", "Áudio"], idealFor: "Estudar e sintetizar material próprio.", attention: "Respostas limitadas às fontes carregadas.", openSource: "Não", autonomy: "Baixa", learning: "Baixa" },
  { id: "copilot", name: "GitHub Copilot", maker: "GitHub", category: "Código", url: "https://github.com/features/copilot", summary: "Assistente de programação dentro do editor e do GitHub.", modalities: ["Texto", "Código"], idealFor: "Desenvolvedores em IDEs populares.", attention: "Revise o código sugerido e licenças.", openSource: "Não", autonomy: "Média", learning: "Média" },
  { id: "cursor", name: "Cursor", maker: "Anysphere", category: "Código", url: "https://cursor.com", summary: "Editor de código com IA nativa e modo agente para mudanças em vários arquivos.", modalities: ["Texto", "Código"], idealFor: "Refatorações e projetos inteiros.", attention: "Mudanças amplas exigem revisão cuidadosa.", openSource: "Não", autonomy: "Alta", learning: "Média" },
  { id: "langgraph", name: "LangGraph", maker: "LangChain", category: "Agentes", url: "https://www.langchain.com/langgraph", summary: "Framework para construir agentes como grafos de estados controláveis.", modalities: ["Código"], idealFor: "Equipes técnicas criando agentes sob medida.", attention: "Requer programação e infraestrutura própria.", openSource: "Sim", autonomy: "Alta", learning: "Alta" },
  { id: "crewai", name: "CrewAI", maker: "CrewAI", category: "Agentes", url: "https://www.crewai.com", summary: "Framework para orquestrar equipes de agentes com papéis definidos.", modalities: ["Código"], idealFor: "Prototipar sistemas multiagente.", attention: "Custos de modelo crescem com muitos agentes.", openSource: "Sim", autonomy: "Alta", learning: "Média" },
  { id: "n8n", name: "n8n", maker: "n8n", category: "Agentes", url: "https://n8n.io", summary: "Automação de fluxos visual com nós de IA e integrações.", modalities: ["Texto", "Integrações"], idealFor: "Automatizar processos sem muito código.", attention: "Licença fair-code; leia os termos para uso comercial.", openSource: "Parcial", autonomy: "Média", learning: "Média" },
  { id: "midjourney", name: "Midjourney", maker: "Midjourney", category: "Mídia", url: "https://www.midjourney.com", summary: "Geração de imagens com forte identidade estética.", modalities: ["Imagem"], idealFor: "Conceitos visuais e direção de arte.", attention: "Verifique direitos de uso nos termos.", openSource: "Não", autonomy: "Baixa", learning: "Média" },
  { id: "runway", name: "Runway", maker: "Runway", category: "Mídia", url: "https://runwayml.com", summary: "Suite criativa para gerar e editar vídeo com IA.", modalities: ["Vídeo", "Imagem"], idealFor: "Criadores e equipes de vídeo.", attention: "Resultados variam; planeje iterações.", openSource: "Não", autonomy: "Baixa", learning: "Média" },
  { id: "elevenlabs", name: "ElevenLabs", maker: "ElevenLabs", category: "Mídia", url: "https://elevenlabs.io", summary: "Síntese e clonagem de voz em vários idiomas.", modalities: ["Áudio", "Voz"], idealFor: "Narração, dublagem e acessibilidade.", attention: "Clonar vozes exige consentimento.", openSource: "Não", autonomy: "Baixa", learning: "Baixa" },
  { id: "notion", name: "Notion AI", maker: "Notion", category: "Produtividade", url: "https://www.notion.com/product/ai", summary: "IA dentro do espaço de trabalho para resumir, escrever e buscar.", modalities: ["Texto"], idealFor: "Equipes que já organizam tudo no Notion.", attention: "Útil principalmente dentro do próprio Notion.", openSource: "Não", autonomy: "Baixa", learning: "Baixa" },
  { id: "huggingface", name: "Hugging Face", maker: "Hugging Face", category: "Agentes", url: "https://huggingface.co", summary: "Hub de modelos, datasets e demos abertos da comunidade.", modalities: ["Texto", "Imagem", "Áudio", "Código"], idealFor: "Explorar e testar modelos abertos.", attention: "Qualidade e licença variam por modelo.", openSource: "Parcial", autonomy: "Baixa", learning: "Alta" },
];

export const QUIZ = [
  { q: "O que diferencia um agente de IA de um chatbot comum?", options: ["Ele só responde mais rápido", "Ele planeja e executa ações em etapas rumo a um objetivo", "Ele não usa modelos de linguagem", "Ele funciona sem dados"], answer: 1, why: "Agentes combinam um modelo com planejamento, memória e ferramentas para agir em várias etapas, não só responder." },
  { q: "Em um sistema multiagente, qual é o papel típico de um orquestrador?", options: ["Gerar imagens", "Distribuir tarefas e consolidar resultados", "Armazenar senhas", "Substituir o usuário"], answer: 1, why: "O orquestrador divide o objetivo, delega a agentes especialistas e junta as saídas." },
  { q: "O que significa IA multimodal?", options: ["IA que roda em vários servidores", "IA que entende e gera vários tipos de dado, como texto, imagem e áudio", "IA com vários idiomas", "IA sem interface"], answer: 1, why: "Modalidades são tipos de informação. Modelos multimodais processam mais de uma." },
  { q: "O que é 'IA física'?", options: ["IA impressa em papel", "IA que percebe e age no mundo real, como robôs e veículos", "IA de academias", "Um tipo de chip"], answer: 1, why: "IA física leva modelos para sistemas que sentem e atuam no ambiente físico." },
  { q: "Qual prática reduz o risco de 'alucinações'?", options: ["Aumentar a criatividade ao máximo", "Exigir fontes e verificar respostas", "Fazer perguntas mais curtas", "Desligar a internet"], answer: 1, why: "Ancorar respostas em fontes verificáveis e revisar com humanos reduz erros factuais." },
  { q: "Por que manter um humano no circuito em agentes autônomos?", options: ["Para deixá-los mais lentos", "Para aprovar ações de impacto e corrigir rumos", "Porque agentes não usam texto", "Não há motivo"], answer: 1, why: "Supervisão humana em pontos críticos equilibra autonomia e segurança." },
];

export const TRENDS = [
  { tag: "Agentes", title: "De assistentes a colegas de trabalho digitais", body: "O foco migra de respostas isoladas para agentes que planejam, usam ferramentas e concluem fluxos inteiros, com governança e supervisão humana como requisitos." , points: ["Orquestração de múltiplos agentes especialistas", "Permissões e trilhas de auditoria", "Métricas de resultado, não de prompts"] },
  { tag: "IA física", title: "Modelos saindo da tela para o mundo", body: "Robótica, veículos e dispositivos passam a usar modelos que percebem o ambiente e agem nele, trazendo novos desafios de segurança e confiabilidade.", points: ["Simulação antes da implantação real", "Sensores + modelos de visão e linguagem", "Segurança física como critério central"] },
  { tag: "Multimodalidade", title: "Texto, imagem, voz e vídeo no mesmo raciocínio", body: "Interfaces combinam modalidades de forma nativa: falar, mostrar e escrever para o mesmo sistema, que responde no formato mais útil.", points: ["Interfaces por voz e câmera", "Análise de documentos visuais", "Acessibilidade ampliada"] },
  { tag: "Confiança", title: "Governança e segurança como diferencial", body: "À medida que sistemas ganham autonomia, cresce a importância de transparência, proteção de dados e avaliação contínua dos modelos.", points: ["Políticas de uso claras", "Avaliações e red teaming", "Proteção contra desinformação"] },
];

export const SOURCES = [
  { name: "Gartner — Top Strategic Technology Trends 2026", url: "https://www.gartner.com/en/articles/top-technology-trends-2026" },
  { name: "McKinsey — The Top Trends in Tech", url: "https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/the-top-trends-in-tech" },
];
