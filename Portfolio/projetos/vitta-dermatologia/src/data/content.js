import { photos } from './images'

/* ------------------------------------------------------------------ */
/* Todo o conteúdo é DEMONSTRATIVO — Vitta Dermatologia é uma clínica  */
/* fictícia criada como case de portfólio da Arventhis.               */
/* ------------------------------------------------------------------ */

export const hero = {
  eyebrow: 'Dermatologia clínica & estética',
  title: 'Sua pele merece cuidado, ciência e atenção em cada detalhe.',
  subtitle:
    'Uma abordagem individualizada em dermatologia clínica e estética, com atenção à saúde, à beleza e ao bem-estar da sua pele.',
  primaryCta: { label: 'Agendar consulta', href: '#contato' },
  secondaryCta: { label: 'Conheça a Vitta', href: '#sobre' },
  pillars: ['Ciência', 'Cuidado', 'Individualidade'],
  card: {
    title: 'Consulta individualizada',
    text: 'Escuta atenta, avaliação completa e um plano pensado para a sua pele.',
  },
}

export const about = {
  eyebrow: 'Sobre a Vitta',
  title: 'Um espaço onde a saúde da pele encontra o tempo de cada pessoa.',
  lead:
    'A Vitta nasce da ideia de que cuidar da pele é, antes de tudo, cuidar de alguém. Por isso, cada atendimento começa pela escuta — e só depois pelos protocolos.',
  body:
    'Unimos dermatologia clínica e estética em uma mesma jornada: diagnóstico criterioso, condutas embasadas em evidências científicas e um ambiente pensado para que você se sinta à vontade em cada etapa.',
  pillars: [
    {
      icon: 'HeartHandshake',
      title: 'Atendimento individualizado',
      text: 'Consultas sem pressa, com plano de cuidado desenhado a partir da sua história, rotina e objetivos.',
    },
    {
      icon: 'Microscope',
      title: 'Conhecimento científico',
      text: 'Indicações fundamentadas em literatura médica atual e em avaliação clínica cuidadosa.',
    },
    {
      icon: 'Leaf',
      title: 'Experiência acolhedora',
      text: 'Ambiente sereno, comunicação clara e acompanhamento próximo do início ao fim.',
    },
  ],
  images: {
    main: { id: photos.aboutInterior, alt: 'Paciente aguardando em sala de espera clara e minimalista' },
    detail: { id: photos.aboutCare, alt: 'Aplicação cuidadosa de creme facial com pincel' },
  },
}

export const specialties = {
  eyebrow: 'Especialidades',
  title: 'Cuidado completo, da saúde à estética.',
  intro:
    'Quatro frentes de atuação que conversam entre si para tratar a pele de forma integral.',
  items: [
    {
      icon: 'Stethoscope',
      title: 'Dermatologia clínica',
      text: 'Diagnóstico e acompanhamento de condições como acne, dermatites, rosácea, alterações de pigmentação, unhas e cabelos.',
    },
    {
      icon: 'Sparkles',
      title: 'Dermatologia estética',
      text: 'Procedimentos que respeitam a naturalidade, indicados após avaliação médica e alinhados às expectativas de cada paciente.',
    },
    {
      icon: 'ShieldCheck',
      title: 'Saúde e prevenção da pele',
      text: 'Avaliação de pintas e lesões, orientação de fotoproteção e rotinas de prevenção para todas as fases da vida.',
    },
    {
      icon: 'HandHeart',
      title: 'Cuidados personalizados',
      text: 'Planos de tratamento e rotinas de skincare prescritas de acordo com tipo de pele, hábitos e objetivos.',
    },
  ],
}

export const treatments = {
  eyebrow: 'Tratamentos',
  title: 'Protocolos pensados para a sua pele.',
  intro:
    'Exemplos demonstrativos de tratamentos. A indicação de qualquer procedimento acontece somente após consulta e avaliação médica individual.',
  items: [
    {
      title: 'Avaliação dermatológica completa',
      category: 'Clínica',
      text: 'Análise detalhada da pele, histórico e hábitos para construir um plano de cuidado sob medida.',
      image: { id: photos.evaluation, alt: 'Profissional realizando avaliação facial em paciente' },
    },
    {
      title: 'Peelings químicos',
      category: 'Estética',
      text: 'Renovação controlada das camadas superficiais da pele, com ativos escolhidos conforme a necessidade.',
      image: { id: photos.peel, alt: 'Paciente com máscara de tratamento facial' },
    },
    {
      title: 'Limpeza de pele terapêutica',
      category: 'Clínica',
      text: 'Higienização profunda associada ao cuidado de peles acneicas, oleosas ou sensíveis.',
      image: { id: photos.cleansing, alt: 'Procedimento de limpeza de pele em ambiente clínico' },
    },
    {
      title: 'Skincare prescrito',
      category: 'Personalizado',
      text: 'Rotina diária com produtos e ativos selecionados para o seu tipo de pele e momento de vida.',
      image: { id: photos.serum, alt: 'Frascos de dermocosméticos em composição minimalista' },
    },
    {
      title: 'Prevenção e fotoproteção',
      category: 'Prevenção',
      text: 'Orientação sobre exposição solar, mapeamento de sinais e hábitos que protegem a pele ao longo do tempo.',
      image: { id: photos.prevention, alt: 'Retrato de pele natural com sardas sob luz suave' },
    },
    {
      title: 'Hidratação e reequilíbrio',
      category: 'Estética',
      text: 'Protocolos para restaurar a barreira cutânea, devolvendo conforto, viço e uniformidade.',
      image: { id: photos.products, alt: 'Bandeja com frascos de cuidados para a pele e flores' },
    },
  ],
}

export const professionals = {
  eyebrow: 'Equipe',
  title: 'Profissionais que acompanham cada etapa.',
  intro:
    'Perfis fictícios, criados apenas para demonstrar a estrutura desta seção. Em um projeto real, aqui entram nomes, fotos e registros profissionais fornecidos pela clínica.',
  items: [
    {
      name: 'Dra. Helena Moraes',
      initials: 'HM',
      role: 'Dermatologia clínica',
      bio: 'Foco em acne, rosácea e doenças inflamatórias da pele, com atenção especial à educação do paciente.',
      focus: ['Acne', 'Rosácea', 'Dermatites'],
    },
    {
      name: 'Dra. Lívia Andrade',
      initials: 'LA',
      role: 'Dermatologia estética',
      bio: 'Abordagem que valoriza a naturalidade, com planos graduais e acompanhamento próximo.',
      focus: ['Rejuvenescimento', 'Peelings', 'Pigmentação'],
    },
    {
      name: 'Dr. Rafael Teixeira',
      initials: 'RT',
      role: 'Saúde e prevenção',
      bio: 'Avaliação de sinais e lesões, orientação de fotoproteção e cuidado preventivo em todas as idades.',
      focus: ['Mapeamento de sinais', 'Fotoproteção', 'Check-up'],
    },
  ],
}

export const gallery = {
  eyebrow: 'Experiência & estrutura',
  title: 'Um ambiente pensado para desacelerar.',
  intro:
    'Luz natural, materiais nobres e silêncio. Cada espaço foi concebido para tornar a experiência tão cuidadosa quanto o tratamento. (Imagens ilustrativas.)',
  items: [
    { id: photos.lounge, alt: 'Sala de tratamento com macas, cortinas e planta em iluminação suave', caption: 'Sala de tratamento' },
    { id: photos.treatmentRoom, alt: 'Sala de procedimentos com maca e iluminação suave', caption: 'Sala de procedimentos' },
    { id: photos.shelf, alt: 'Produtos de cuidado com a pele sobre cômoda de madeira', caption: 'Dermocosméticos' },
    { id: photos.vanity, alt: 'Bancada com velas e itens de cuidado pessoal', caption: 'Espaço de preparo' },
    { id: photos.reading, alt: 'Mesa de madeira com livros, abajur e produtos de skincare', caption: 'Sala de espera' },
  ],
  highlights: [
    { icon: 'Clock', label: 'Consultas com tempo dedicado' },
    { icon: 'Sun', label: 'Ambientes com luz natural' },
    { icon: 'Feather', label: 'Atmosfera serena e reservada' },
  ],
}

export const faq = {
  eyebrow: 'Dúvidas frequentes',
  title: 'Antes da sua consulta.',
  intro: 'Respostas para as perguntas mais comuns. Se a sua não estiver aqui, fale com a nossa equipe.',
  items: [
    {
      q: 'Como funciona a primeira consulta?',
      a: 'A primeira consulta é dedicada a conhecer você: histórico de saúde, rotina, queixas e objetivos. Em seguida é feita a avaliação da pele e, ao final, você recebe orientações e um plano de cuidado individualizado.',
    },
    {
      q: 'Preciso de consulta antes de realizar um procedimento estético?',
      a: 'Sim. Todo procedimento é indicado somente após avaliação médica, que considera tipo de pele, histórico, expectativas e possíveis contraindicações.',
    },
    {
      q: 'Quais especialidades são atendidas?',
      a: 'Dermatologia clínica, dermatologia estética, saúde e prevenção da pele e cuidados dermatológicos personalizados, incluindo prescrição de rotinas de skincare.',
    },
    {
      q: 'Como faço para agendar?',
      a: 'Preencha o formulário desta página com seus dados e sua preferência de contato. A equipe retorna para encontrar o melhor horário. Também é possível entrar em contato pelos canais informados no rodapé.',
    },
    {
      q: 'A clínica atende convênios?',
      a: 'Esta é uma informação demonstrativa: em um projeto real, aqui seriam listadas as formas de pagamento e convênios aceitos pela clínica.',
    },
    {
      q: 'Posso remarcar ou cancelar uma consulta?',
      a: 'Sim. Pedimos apenas que o aviso seja feito com antecedência, para que o horário possa ser oferecido a outro paciente.',
    },
  ],
}

export const contact = {
  eyebrow: 'Contato & agendamento',
  title: 'Vamos cuidar da sua pele juntos?',
  intro:
    'Deixe seus dados e diga como prefere ser contatado. Nossa equipe retorna para encontrar o melhor horário para você.',
  preferences: [
    { value: 'whatsapp', label: 'WhatsApp' },
    { value: 'telefone', label: 'Ligação' },
    { value: 'email', label: 'E-mail' },
  ],
}
