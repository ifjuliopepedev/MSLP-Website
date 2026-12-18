// All site copy, per language. Pages read t(lang).
export type Lang = 'en' | 'pt';

const en = {
  meta: {
    description: 'My Sleeper is a first-person car-building game: build any car part by part, drive it on official or community maps, alone or in co-op.',
  },
  nav: { game: 'The game', mods: 'Mods', ai: 'Mods with AI', workshop: 'Workshop', buy: 'Buy on Steam', language: 'Português', languageHref: 'pt' },
  home: {
    title: 'Build any car, bolt by bolt. Drive it on any map.',
    lead: 'My Sleeper is a car-building game played in first person. Every car is made of real parts you buy, bolt on and keep running. Each map, official or made by the community, gives you a different goal.',
    earlyAccess: 'In Early Access on Steam. Updates come often, and your saves carry over.',
    watch: 'Play video',
    pillars: [
      { title: 'Part by part', text: 'Engine, gearbox, wheels, panels, fluids. Every part is bolted on by hand, wears out and can be swapped.' },
      { title: 'Any car, any map', text: 'Many cars and any kind of vehicle, on the official map or on maps from the Workshop, each one with its own goal.' },
      { title: 'Alone or with friends', text: 'Play solo or in online co-op with up to 4 players, sharing the same garage and the same world.' },
    ],
    screenshots: 'From the game',
    modsTitle: 'Make your own mods. Even without coding.',
    modsText: 'Items, cars, maps and scripts, made with the free MSLP Mod Creator for Unity and shared on the Steam Workshop. You can also ask an AI to write the code: give it our docs link and describe the mod.',
    modsCta: 'Start modding',
    aiCta: 'Make a mod with AI',
    communityTitle: 'Follow the garage',
  },
  game: {
    title: 'The game',
    lead: 'A sleeper is a car that looks plain on the outside and hides what you built under the hood. Here is how you get there.',
    sections: [
      { title: 'Building', text: 'Cars come apart for real. Each part sits in its own slot, held by bolts you tighten with the right wrench. Some parts need others first, fluids need filling, and worn parts have to be swapped. Jack the car up, slide under it on a creeper, and work.' },
      { title: 'Money and jobs', text: 'Parts cost money. Earn it with jobs on the map: farming sugar cane and selling it to the ethanol mill, delivering gas cylinders and pizza, driving a taxi, towing cars. Buy parts in stores and online, and check your balance on the bank app of your phone.' },
      { title: 'The world', text: 'The official map is set in Brazil, with traffic, people on the streets, day and night, rain and street races where you can bet. Create your own character before you start.' },
      { title: 'Co-op', text: 'Up to 4 players in the same world. Each one has their own money and character, and you can build the same car together.' },
      { title: 'Maps from the community', text: 'Maps made with the Mod Creator load like the official one and can bring their own goals, stores and jobs.' },
    ],
    gallery: 'Screenshots',
  },
  mods: {
    title: 'Mods',
    lead: 'Everything the game uses for its own content is open to mods: items, car parts, vehicles, stores, maps and code. Players get mods from the Steam Workshop.',
    paths: [
      { title: 'Without code', text: 'Make items, parts, vehicles, stores and maps in the Unity editor with the Mod Creator tools: Item Creator, Vehicle Creator and Validator, Map Creator, roads and power poles.' },
      { title: 'With C#', text: 'Add behaviour with your own scripts. A ModBehaviour runs on its own when the mod loads; a ModMonoBehaviour lives on your prefabs. The game checks every mod\'s code before it runs, so players stay safe.' },
      { title: 'With AI', text: 'Give an AI assistant the link to our modding docs and describe what you want. It reads the whole game API and writes the scripts.' },
    ],
    startTitle: 'Getting started',
    steps: [
      'Install Unity Hub and the Unity version the Mod Creator asks for.',
      'Download the Mod Creator from GitHub (Code > Download ZIP, or clone it with Git) and unzip it.',
      'In Unity Hub, choose Add > Add project from disk and pick the folder.',
      'Open it. The Getting Started window walks you through your first mod.',
      'Export your mod from My Sleeper > Mod Creator: you get one .mslp file.',
      'Test it in Documents/My Sleeper/Mods, then publish it on the Workshop from the same window.',
    ],
    download: 'Download the Mod Creator',
    github: 'See it on GitHub',
    aiCta: 'Make a mod with AI',
  },
  ai: {
    title: 'Make mods with AI',
    lead: 'Our modding docs are written for AI assistants: the whole game API, the rules the game enforces and complete example mods, updated with every game update.',
    linkLabel: 'Paste this link into your AI',
    copy: 'Copy link',
    copied: 'Link copied',
    stepsTitle: 'How it works',
    steps: [
      'Copy the link above and paste it into your AI assistant (ChatGPT, Claude, Gemini...).',
      'Describe the mod in plain words: what it should do, when, and for whom.',
      'Put the scripts it writes in Custom Scripts inside the Mod Creator, and the assets in Assets.',
      'Export from My Sleeper > Mod Creator and test it in the game. If something fails, paste the error back to the AI.',
    ],
    tip: 'Ask the AI to read the guide first, and to use only what the docs list.',
    guideTitle: 'The guide your AI reads',
    guideMissing: 'The docs are being published to the Mod Creator repository. Until then, the link above shows nothing.',
    browse: 'Browse the docs on GitHub',
  },
  workshop: {
    title: 'Workshop',
    lead: 'Mods made by players: cars, parts, tools and maps. Subscribe on Steam and turn them on in the Mods menu of the game.',
    open: 'Open the Workshop on Steam',
    empty: 'See every mod on the Steam Workshop.',
    subscribers: 'subscribers',
  },
  footer: {
    made: 'My Sleeper. All rights reserved.',
    wiki: 'Wiki',
  },
};

const pt: typeof en = {
  meta: {
    description: 'My Sleeper é um jogo de montar carros em primeira pessoa: monte qualquer carro peça por peça e dirija em mapas oficiais ou da comunidade, sozinho ou em co-op.',
  },
  nav: { game: 'O jogo', mods: 'Mods', ai: 'Mods com IA', workshop: 'Workshop', buy: 'Comprar na Steam', language: 'English', languageHref: '' },
  home: {
    title: 'Monte qualquer carro, parafuso por parafuso. Dirija em qualquer mapa.',
    lead: 'My Sleeper é um jogo de montar carros em primeira pessoa. Cada carro é feito de peças de verdade que você compra, parafusa e mantém funcionando. Cada mapa, oficial ou feito pela comunidade, traz um objetivo diferente.',
    earlyAccess: 'Em Acesso Antecipado na Steam. As atualizações são frequentes e seus saves continuam valendo.',
    watch: 'Ver vídeo',
    pillars: [
      { title: 'Peça por peça', text: 'Motor, câmbio, rodas, lataria, fluidos. Cada peça é parafusada à mão, se desgasta e pode ser trocada.' },
      { title: 'Qualquer carro, qualquer mapa', text: 'Vários carros e qualquer tipo de veículo, no mapa oficial ou em mapas da Workshop, cada um com seu objetivo.' },
      { title: 'Sozinho ou com amigos', text: 'Jogue solo ou em co-op online com até 4 jogadores, na mesma garagem e no mesmo mundo.' },
    ],
    screenshots: 'Do jogo',
    modsTitle: 'Crie seus próprios mods. Mesmo sem programar.',
    modsText: 'Itens, carros, mapas e scripts, feitos com o MSLP Mod Creator para Unity, gratuito, e compartilhados na Steam Workshop. Você também pode pedir para uma IA escrever o código: passe o link das nossas docs e descreva o mod.',
    modsCta: 'Começar a criar mods',
    aiCta: 'Criar um mod com IA',
    communityTitle: 'Acompanhe a garagem',
  },
  game: {
    title: 'O jogo',
    lead: 'Sleeper é o carro que parece comum por fora e esconde o que você montou embaixo do capô. É assim que você chega lá.',
    sections: [
      { title: 'Montagem', text: 'Os carros desmontam de verdade. Cada peça tem seu encaixe, presa por parafusos que você aperta com a chave certa. Algumas peças precisam de outras antes, os fluidos precisam ser completados e peças gastas precisam ser trocadas. Levante o carro no macaco, deite no carrinho e trabalhe.' },
      { title: 'Dinheiro e trabalhos', text: 'Peça custa dinheiro. Ganhe com os trabalhos do mapa: plantar cana e vender para a usina de etanol, entregar gás e pizza, dirigir táxi, rebocar carros. Compre peças nas lojas e pela internet, e veja o saldo no app do banco do seu celular.' },
      { title: 'O mundo', text: 'O mapa oficial se passa no Brasil, com trânsito, gente na rua, dia e noite, chuva e rachas onde dá para apostar. Crie seu personagem antes de começar.' },
      { title: 'Co-op', text: 'Até 4 jogadores no mesmo mundo. Cada um tem seu dinheiro e seu personagem, e vocês podem montar o mesmo carro juntos.' },
      { title: 'Mapas da comunidade', text: 'Mapas feitos com o Mod Creator carregam como o oficial e podem trazer seus próprios objetivos, lojas e trabalhos.' },
    ],
    gallery: 'Imagens',
  },
  mods: {
    title: 'Mods',
    lead: 'Tudo o que o jogo usa no seu próprio conteúdo está aberto para mods: itens, peças, veículos, lojas, mapas e código. Os jogadores pegam os mods na Steam Workshop.',
    paths: [
      { title: 'Sem código', text: 'Crie itens, peças, veículos, lojas e mapas no editor da Unity com as ferramentas do Mod Creator: Item Creator, Vehicle Creator e Validator, Map Creator, estradas e postes.' },
      { title: 'Com C#', text: 'Adicione comportamento com seus próprios scripts. Um ModBehaviour roda sozinho quando o mod carrega; um ModMonoBehaviour fica nos seus prefabs. O jogo verifica o código de cada mod antes de rodar, para proteger os jogadores.' },
      { title: 'Com IA', text: 'Passe para um assistente de IA o link das nossas docs de modding e descreva o que você quer. Ele lê todo o API do jogo e escreve os scripts.' },
    ],
    startTitle: 'Como começar',
    steps: [
      'Instale o Unity Hub e a versão da Unity que o Mod Creator pede.',
      'Baixe o Mod Creator no GitHub (Code > Download ZIP, ou clone com Git) e descompacte.',
      'No Unity Hub, escolha Add > Add project from disk e selecione a pasta.',
      'Abra o projeto. A janela Getting Started guia você no primeiro mod.',
      'Exporte o mod em My Sleeper > Mod Creator: sai um único arquivo .mslp.',
      'Teste em Documentos/My Sleeper/Mods e depois publique na Workshop pela mesma janela.',
    ],
    download: 'Baixar o Mod Creator',
    github: 'Ver no GitHub',
    aiCta: 'Criar um mod com IA',
  },
  ai: {
    title: 'Crie mods com IA',
    lead: 'Nossas docs de modding são escritas para assistentes de IA: todo o API do jogo, as regras que o jogo aplica e mods de exemplo completos, atualizadas a cada atualização do jogo.',
    linkLabel: 'Cole este link na sua IA',
    copy: 'Copiar link',
    copied: 'Link copiado',
    stepsTitle: 'Como funciona',
    steps: [
      'Copie o link acima e cole no seu assistente de IA (ChatGPT, Claude, Gemini...).',
      'Descreva o mod com suas palavras: o que ele faz, quando e para quem.',
      'Coloque os scripts que ele escrever em Custom Scripts, dentro do Mod Creator, e os assets em Assets.',
      'Exporte em My Sleeper > Mod Creator e teste no jogo. Se algo falhar, cole o erro de volta para a IA.',
    ],
    tip: 'Peça para a IA ler o guia primeiro e usar só o que as docs listam.',
    guideTitle: 'O guia que sua IA lê',
    guideMissing: 'As docs estão sendo publicadas no repositório do Mod Creator. Até lá, o link acima não mostra nada.',
    browse: 'Ver as docs no GitHub',
  },
  workshop: {
    title: 'Workshop',
    lead: 'Mods feitos pelos jogadores: carros, peças, ferramentas e mapas. Inscreva-se na Steam e ative no menu Mods do jogo.',
    open: 'Abrir a Workshop na Steam',
    empty: 'Veja todos os mods na Steam Workshop.',
    subscribers: 'inscritos',
  },
  footer: {
    made: 'My Sleeper. Todos os direitos reservados.',
    wiki: 'Wiki',
  },
};

export const strings = { en, pt };
export const t = (lang: Lang) => strings[lang];

// Page path in a language: "/mods" -> "/pt/mods"
export function localePath(lang: Lang, path: string): string {
  const clean = path === '/' ? '' : path;
  return lang === 'en' ? (clean || '/') : `/pt${clean}`;
}
