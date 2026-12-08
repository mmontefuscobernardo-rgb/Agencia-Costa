export const AFFILIATE_CHECKOUT_URL =
  'https://pay.herospark.com/curso-5-em-1-de-portaria-226029?referral_code=jo85DsNQ4zox9352Vj2SG4rH.226029';

export const COURSE_PRICING = {
  originalPrice: 'R$ 197,00',
  cashPrice: 'R$ 79,99',
  installmentsCount: 12,
  installmentsLabel: 'em até 12x no cartão',
  guaranteeDays: 7,
};

export const WHATSAPP_CONFIG = {
  phone: '5511949862676',
  formattedPhone: '(11) 94986-2676',
  displayLabel: 'WhatsApp (11) 94986-2676',
  defaultMessage:
    'Olá! Gostaria de tirar uma dúvida sobre o Curso 5 em 1 de Portaria e Controle de Acesso.',
};

export function getWhatsAppUrl(message: string = WHATSAPP_CONFIG.defaultMessage): string {
  const digits = WHATSAPP_CONFIG.phone.replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  return digits
    ? `https://wa.me/${digits}?text=${encoded}`
    : `https://api.whatsapp.com/send?text=${encoded}`;
}

export interface CertificationRole {
  index: string;
  title: string;
  cbo: string;
  summary: string;
  workplaces: string[];
  featured?: boolean;
}

export const CERTIFICATION_ROLES: CertificationRole[] = [
  {
    index: '01',
    title: 'Controlador de Acesso',
    cbo: 'CBO 5174-10',
    summary:
      'Operação técnica de catracas, cancelas, triagem de pedestres, cadastro digital de visitantes, conferência de notas fiscais e controle rigoroso de entrada e saída de veículos.',
    workplaces: ['Condomínios Empresariais', 'Indústrias', 'Centros Logísticos'],
    featured: true,
  },
  {
    index: '02',
    title: 'Porteiro Patrimonial',
    cbo: 'CBO 5174-10',
    summary:
      'Gestão completa de guaritas residenciais e comerciais, atendimento telefônico e por interfone, protocolo de encomendas e preenchimento técnico do livro de ocorrências.',
    workplaces: ['Condomínios Residenciais', 'Hospitais', 'Instituições de Ensino'],
    featured: true,
  },
  {
    index: '03',
    title: 'Recepcionista Corporativo',
    cbo: 'CBO 4221-05',
    summary:
      'Atendimento cordial de alto padrão em halls empresariais, emissão de crachás de identificação, etiqueta profissional e direcionamento ágil de clientes e executivos.',
    workplaces: ['Prédios Comerciais', 'Clínicas', 'Escritórios'],
  },
  {
    index: '04',
    title: 'Fiscal de Piso',
    cbo: 'CBO 5174-20',
    summary:
      'Monitoramento preventivo de áreas comuns, observação de movimentações atípicas, apoio à equipe de segurança em eventos e proteção organizada de espaços públicos ou privados.',
    workplaces: ['Shoppings', 'Supermercados', 'Eventos Corporativos'],
  },
  {
    index: '05',
    title: 'Fiscal de Loja',
    cbo: 'CBO 5174-20',
    summary:
      'Prevenção de perdas no varejo, acompanhamento discreto de fluxo em salões de venda, verificação de procedimentos operacionais e comunicação ágil via rádio comunicador.',
    workplaces: ['Redes de Varejo', 'Lojas de Departamento', 'Farmácias'],
  },
];

export interface CurriculumArea {
  id: string;
  label: string;
  title: string;
  description: string;
  lessons: {
    code: string;
    topic: string;
    detail: string;
  }[];
}

export const CURRICULUM_AREAS: CurriculumArea[] = [
  {
    id: 'controle-acesso',
    label: 'Controle de Acesso',
    title: 'Protocolos de Triagem, Cadastro e Liberação',
    description:
      'Procedimentos padronizados para identificar moradores, visitantes, prestadores de serviço e frota sem comprometer a agilidade ou a segurança do perímetro.',
    lessons: [
      {
        code: '01',
        topic: 'Identificação e credenciamento seguro',
        detail: 'Conferência documental, registro fotográfico e emissão de crachás.',
      },
      {
        code: '02',
        topic: 'Fluxo de prestadores e entregas',
        detail: 'Autorização prévia, conferência de volumes e acompanhamento de rotas.',
      },
      {
        code: '03',
        topic: 'Controle de veículos e garagens',
        detail: 'Operação de cancelas, portões automáticos e inspeção visual preventiva.',
      },
      {
        code: '04',
        topic: 'Gestão de conflitos na entrada',
        detail: 'Postura firme e educada diante de recusas ou visitantes sem autorização.',
      },
    ],
  },
  {
    id: 'portaria-guarita',
    label: 'Portaria e Guarita',
    title: 'Rotina Diária, Livro de Ocorrências e Troca de Turno',
    description:
      'Domínio completo das responsabilidades operacionais do posto de portaria, garantindo continuidade de informações entre turnos e registro formal de eventos.',
    lessons: [
      {
        code: '01',
        topic: 'Organização do posto de serviço',
        detail: 'Checklist de abertura, conferência de chaves, rádios e equipamentos.',
      },
      {
        code: '02',
        topic: 'Redação do livro de ocorrências',
        detail: 'Registro claro, objetivo e com validade administrativa de incidentes.',
      },
      {
        code: '03',
        topic: 'Recebimento de correspondências',
        detail: 'Protocolo de encomendas, malotes e notificações judiciais ou oficiais.',
      },
      {
        code: '04',
        topic: 'Passagem de plantão eficiente',
        detail: 'Transmissão de pendências críticas e orientações da administração.',
      },
    ],
  },
  {
    id: 'cftv-tecnologia',
    label: 'CFTV e Equipamentos',
    title: 'Monitoramento Eletrônico, Alarmes e Comunicação',
    description:
      'Capacitação prática para operar sistemas modernos de portaria eletrônica, centrais de interfonia, câmeras de segurança e rádio comunicação.',
    lessons: [
      {
        code: '01',
        topic: 'Leitura e operação de CFTV',
        detail: 'Acompanhamento de câmeras perimetrais, pontos cegos e gravações.',
      },
      {
        code: '02',
        topic: 'Centrais de interfonia e PABX',
        detail: 'Atendimento cordial, transferência de ramais e registro de recados.',
      },
      {
        code: '03',
        topic: 'Uso correto de rádio comunicador',
        detail: 'Código Q internacional, clareza na transmissão e disciplina de canal.',
      },
      {
        code: '04',
        topic: 'Portaria remota e biometria',
        detail: 'Noções de leitores biométricos, tags veiculares e controle via software.',
      },
    ],
  },
  {
    id: 'recepcao-fiscalizacao',
    label: 'Recepção e Fiscalização',
    title: 'Atendimento Corporativo e Prevenção de Perdas',
    description:
      'Habilidades comportamentais e técnicas de observação para atuar na recepção de empresas e na fiscalização preventiva em lojas e pisos comerciais.',
    lessons: [
      {
        code: '01',
        topic: 'Apresentação pessoal e postura',
        detail: 'Comunicação verbal clara, sigilo profissional e imagem corporativa.',
      },
      {
        code: '02',
        topic: 'Técnicas de observação preventiva',
        detail: 'Identificação de comportamentos suspeitos sem constrangimento ao cliente.',
      },
      {
        code: '03',
        topic: 'Procedimentos em prevenção de perdas',
        detail: 'Acompanhamento discreto, registro interno e acionamento da supervisão.',
      },
      {
        code: '04',
        topic: 'Atendimento a públicos diversos',
        detail: 'Acessibilidade, prioridade legal e resolução ágil de solicitações.',
      },
    ],
  },
  {
    id: 'prevencao-emergencias',
    label: 'Postura e Emergências',
    title: 'Prevenção de Riscos, Incêndios e Primeiras Ações',
    description:
      'Como agir com calma e critério técnico diante de sinistros, emergências médicas, falhas elétricas ou tentativas de invasão e golpe do falso prestador.',
    lessons: [
      {
        code: '01',
        topic: 'Prevenção contra golpes comuns',
        detail: 'Identificação de falsos entregadores, técnicos e engenharia social.',
      },
      {
        code: '02',
        topic: 'Noções de combate a incêndio',
        detail: 'Classes de fogo, tipos de extintores e rotas de evacuação segura.',
      },
      {
        code: '03',
        topic: 'Acionamento de emergência',
        detail: 'Comunicação imediata com Polícia Militar, SAMU, Bombeiros e síndico.',
      },
      {
        code: '04',
        topic: 'Ética e limites legais da função',
        detail: 'Direitos, deveres e atribuições legais da portaria e controle de acesso.',
      },
    ],
  },
];

export const OFFER_INCLUDES = [
  'Acesso imediato e integral às 5 formações profissionais no mesmo ambiente',
  'Certificado digital válido em todo o território nacional com os 5 cargos e CBOs',
  'Módulos gravados em vídeo para assistir no celular, tablet ou computador',
  'Material complementar com modelos de checklist e livro de ocorrências',
  'Orientação prática para montar currículo focado em empresas de portaria e segurança',
  'Garantia incondicional de 7 dias para testar todo o conteúdo sem risco',
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'O certificado é válido para conseguir emprego em todo o Brasil?',
    answer:
      'Sim. O certificado é emitido conforme a Lei nº 9.394/96 e o Decreto Presidencial nº 5.154/04 para cursos livres de qualificação profissional, contendo carga horária, conteúdo programático e a descrição das 5 ocupações (CBOs) aceitas por condomínios, empresas terceirizadas, hospitais e redes de varejo.',
  },
  {
    question: 'Preciso ter experiência prévia na área de segurança para fazer o curso?',
    answer:
      'Não. O treinamento foi estruturado do zero ao operacional, explicando passo a passo cada rotina de portaria, controle de acesso, atendimento ao público e uso de equipamentos, ideal tanto para quem busca o primeiro emprego quanto para quem deseja se atualizar.',
  },
  {
    question: 'Como funciona o acesso após a confirmação do pagamento?',
    answer:
      'Assim que o pagamento for aprovado na plataforma HeroSpark, você recebe automaticamente um e-mail com seu login e senha de acesso. Pagamentos via PIX ou cartão de crédito liberam o acesso em poucos minutos; boletos bancários liberam após a compensação.',
  },
  {
    question: 'Vou receber um certificado para as 5 funções ou precisarei pagar à parte?',
    answer:
      'Não há nenhuma cobrança adicional. Com uma única matrícula promocional você tem acesso completo a todo o conteúdo e garante a certificação abrangendo Controlador de Acesso, Porteiro Patrimonial, Recepcionista, Fiscal de Piso e Fiscal de Loja.',
  },
  {
    question: 'Consigo assistir às aulas pelo celular?',
    answer:
      'Sim. A área de alunos funciona diretamente no navegador do seu celular, tablet ou computador, permitindo estudar no seu próprio ritmo e revisar os módulos sempre que precisar.',
  },
  {
    question: 'Como funciona a garantia de 7 dias?',
    answer:
      'Você tem 7 dias corridos após a matrícula para acessar as aulas e avaliar o material. Se entender que o curso não atende ao seu objetivo profissional, basta solicitar o reembolso integral dentro do prazo.',
  },
];

export const WHATSAPP_TOPICS = [
  {
    id: 'certificado',
    label: 'Dúvidas sobre o certificado e CBOs',
    message:
      'Olá! Tenho interesse no Curso 5 em 1 de Portaria e Controle de Acesso e gostaria de tirar uma dúvida sobre o certificado e os CBOs.',
  },
  {
    id: 'pagamento',
    label: 'Formas de pagamento e acesso',
    message:
      'Olá! Gostaria de saber mais detalhes sobre o parcelamento, pagamento via PIX e liberação do acesso ao Curso 5 em 1 de Portaria.',
  },
  {
    id: 'conteudo',
    label: 'Como funciona o curso 5 em 1',
    message:
      'Olá! Quero entender melhor como funcionam as aulas para Controlador de Acesso, Porteiro, Recepcionista e Fiscal.',
  },
];
