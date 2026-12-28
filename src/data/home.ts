export type Locale = 'en' | 'es';

const en = {
  metadata: {
    title: 'Kubekub: AI agents in production on Kubernetes',
    description:
      'Kubekub designs and builds secure, open source platforms for AI agents on Kubernetes, running in your own environment.',
  },
  hero: {
    title: 'Kubekub takes your AI agents to production on Kubernetes.',
    subtitle: 'Secure, open source, and running in your own environment.',
    primary: { text: "Let's talk", href: '/contact' },
    secondary: { text: 'See the blueprint', href: '/blueprint' },
  },
  problem: {
    title: 'The agents work in the demo. Then nobody approves them for production.',
    intro: 'Security and compliance ask three fair questions, and there is no clear answer yet.',
    questions: [
      'Which models and tools can each agent use?',
      'With whose permissions does it act?',
      'Can you trace what it did, and who approved it?',
    ],
  },
  platform: {
    title: 'An AI platform that answers those questions',
    intro: 'The answers belong in the platform, so each team does not have to solve them again for every agent.',
    items: [
      {
        name: 'Gateway',
        tools: 'agentgateway',
        text: 'One controlled entry point for traffic to models, MCP tools and other agents. Access rules, limits and traces are applied here.',
      },
      {
        name: 'Runtime',
        tools: 'kagent, agent-substrate',
        text: 'Agents are managed as Kubernetes resources and run in isolated sandboxes.',
      },
      {
        name: 'Identity',
        tools: 'Keycloak, OpenFGA',
        text: 'Every call has a known user and agent behind it, with permissions per tool.',
      },
      {
        name: 'Operations',
        tools: 'Argo CD, OpenTelemetry',
        text: 'Every change goes through Git, and every request can be observed.',
      },
    ],
    exploring: 'Kubekub is also exploring MLflow and Kubeflow as the next step for the platform.',
    link: { text: 'See the full blueprint', href: '/blueprint' },
  },
  aiAct: {
    title: 'How the platform helps with the EU AI Act',
    intro:
      'For high-risk systems, the Act asks for controls that are easier to build into the platform than to add later.',
    askLabel: 'What the Act asks for',
    giveLabel: 'What the platform provides',
    items: [
      {
        article: 'Article 12',
        ask: 'Automatic logging of events',
        give: 'agentgateway sees each model and tool call, and exports traces and logs through OpenTelemetry to storage you control.',
      },
      {
        article: 'Article 14',
        ask: 'Human oversight',
        give: 'Sensitive tools can require a person to approve the action, and access can be withdrawn in one place.',
      },
      {
        article: 'Article 15',
        ask: 'Robustness and cybersecurity',
        give: 'Least-privilege access to tools, isolated agents, and network policies that deny traffic by default.',
      },
    ],
    note: 'A platform gives you controls and evidence. It does not make you compliant by itself. Classifying your systems and the legal assessment stay with your company.',
  },
  process: {
    title: 'How it works',
    items: [
      {
        name: 'Design',
        text: 'Review your use cases, your cluster and your security requirements, and agree on the architecture.',
      },
      {
        name: 'Build',
        text: 'Hands-on work with your team, in your environment, with everything in your Git repositories.',
      },
      {
        name: 'Hand over',
        text: 'Documentation, runbooks and training, so your team can operate the platform without Kubekub.',
      },
    ],
  },
  experience: {
    title: 'The experience behind Kubekub',
    intro: 'Platform work done in previous roles at these companies.',
    items: [
      {
        company: 'Hexagon',
        text: 'Replaced Okta with a self-hosted Keycloak on AWS. Three years in production with only minor incidents.',
      },
      {
        company: 'Roche',
        text: 'Architecture of three Kubernetes platforms on Google Cloud for regulated clinical software.',
      },
      {
        company: 'Docplanner',
        text: 'Contributed to an AI platform with a gateway for Azure OpenAI, AWS Bedrock and OpenAI, and MCP tooling.',
      },
    ],
  },
  contact: {
    title: 'Do you have agents waiting for production?',
    text: 'Tell Kubekub what you are building and what is blocking it.',
    action: { text: "Let's talk", href: '/contact' },
  },
};

export type HomeContent = typeof en;

const es: HomeContent = {
  metadata: {
    title: 'Kubekub: agentes de IA en producción sobre Kubernetes',
    description:
      'Kubekub diseña y construye plataformas seguras y open source para agentes de IA sobre Kubernetes, en tu propio entorno.',
  },
  hero: {
    title: 'Kubekub lleva tus agentes de IA a producción sobre Kubernetes.',
    subtitle: 'Seguro, open source y en tu propio entorno.',
    primary: { text: 'Hablemos', href: '/es/contact' },
    secondary: { text: 'Ver el blueprint', href: '/es/blueprint' },
  },
  problem: {
    title: 'Los agentes funcionan en la demo. Después nadie los aprueba para producción.',
    intro: 'Seguridad y cumplimiento hacen tres preguntas razonables que todavía no tienen una respuesta clara.',
    questions: [
      '¿Qué modelos y herramientas puede usar cada agente?',
      '¿Con los permisos de quién actúa?',
      '¿Puedes rastrear qué hizo y quién lo aprobó?',
    ],
  },
  platform: {
    title: 'Una plataforma de IA que responde a esas preguntas',
    intro:
      'Las respuestas deben estar en la plataforma, para que cada equipo no tenga que resolverlas de nuevo con cada agente.',
    items: [
      {
        name: 'Gateway',
        tools: 'agentgateway',
        text: 'Un único punto de entrada controlado para el tráfico hacia modelos, herramientas MCP y otros agentes. Aquí se aplican las reglas de acceso, los límites y las trazas.',
      },
      {
        name: 'Ejecución',
        tools: 'kagent, agent-substrate',
        text: 'Los agentes se gestionan como recursos de Kubernetes y se ejecutan en entornos aislados.',
      },
      {
        name: 'Identidad',
        tools: 'Keycloak, OpenFGA',
        text: 'Detrás de cada llamada hay un usuario y un agente conocidos, con permisos por herramienta.',
      },
      {
        name: 'Operaciones',
        tools: 'Argo CD, OpenTelemetry',
        text: 'Cada cambio pasa por Git y cada petición se puede observar.',
      },
    ],
    exploring: 'Kubekub también está explorando MLflow y Kubeflow como siguiente paso de la plataforma.',
    link: { text: 'Ver el blueprint completo', href: '/es/blueprint' },
  },
  aiAct: {
    title: 'Cómo ayuda la plataforma con el Reglamento de IA de la UE',
    intro:
      'Para los sistemas de alto riesgo, el Reglamento (EU AI Act) pide controles que son más fáciles de integrar en la plataforma que de añadir después.',
    askLabel: 'Qué pide el Reglamento',
    giveLabel: 'Qué aporta la plataforma',
    items: [
      {
        article: 'Artículo 12',
        ask: 'Registro automático de eventos',
        give: 'agentgateway ve cada llamada a modelos y herramientas, y exporta trazas y logs con OpenTelemetry a un almacenamiento que controlas tú.',
      },
      {
        article: 'Artículo 14',
        ask: 'Supervisión humana',
        give: 'Las herramientas sensibles pueden exigir que una persona apruebe la acción, y el acceso se puede retirar desde un solo lugar.',
      },
      {
        article: 'Artículo 15',
        ask: 'Solidez y ciberseguridad',
        give: 'Acceso a herramientas con mínimo privilegio, agentes aislados y políticas de red que deniegan el tráfico por defecto.',
      },
    ],
    note: 'Una plataforma te da controles y evidencias. Por sí sola no garantiza el cumplimiento. La clasificación de tus sistemas y la evaluación legal corresponden a tu empresa.',
  },
  process: {
    title: 'Cómo funciona',
    items: [
      {
        name: 'Diseño',
        text: 'Revisar tus casos de uso, tu clúster y tus requisitos de seguridad, y acordar la arquitectura.',
      },
      {
        name: 'Construcción',
        text: 'Trabajo práctico con tu equipo, en tu entorno y con todo en tus repositorios Git.',
      },
      {
        name: 'Entrega',
        text: 'Documentación, runbooks y formación, para que tu equipo opere la plataforma sin Kubekub.',
      },
    ],
  },
  experience: {
    title: 'La experiencia detrás de Kubekub',
    intro: 'Trabajo de plataforma realizado en puestos anteriores en estas empresas.',
    items: [
      {
        company: 'Hexagon',
        text: 'Sustitución de Okta por un Keycloak propio en AWS. Tres años en producción con solo incidentes menores.',
      },
      {
        company: 'Roche',
        text: 'Arquitectura de tres plataformas Kubernetes en Google Cloud para software clínico regulado.',
      },
      {
        company: 'Docplanner',
        text: 'Contribución a una plataforma de IA con un gateway para Azure OpenAI, AWS Bedrock y OpenAI, y herramientas MCP.',
      },
    ],
  },
  contact: {
    title: '¿Tienes agentes esperando para pasar a producción?',
    text: 'Cuéntale a Kubekub qué estás construyendo y qué lo está bloqueando.',
    action: { text: 'Hablemos', href: '/es/contact' },
  },
};

export const homeContent: Record<Locale, HomeContent> = { en, es };
