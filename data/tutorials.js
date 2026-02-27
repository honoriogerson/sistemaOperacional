const tutorials = [
  {
    id: "windows11-virtualbox",
    title: "Windows 11 no VirtualBox",
    subtitle: "Instalação + configuração básica",
    cards: [
      {
        title: "Preparação do Terreno",
        content: `Antes de abrir o VirtualBox, você precisa de dois "ingredientes" essenciais:
        <ul>
          <li><strong>O Instalador:</strong> Baixe a ISO oficial do Windows 11 no site da Microsoft.</li>
          <li><strong>O Software:</strong> Certifique-se de que o Oracle VM VirtualBox (versão 7.0 ou superior) está instalado, pois ele já automatiza a configuração do TPM.</li>
        </ul>`,
        tips: ["Verifique se a virtualização está habilitada na BIOS do seu PC."]
      },
      {
        title: "Criando a Identidade da VM",
        content: `No VirtualBox, clique em <strong>Novo</strong> e preencha:
        <ul>
          <li><strong>Nome:</strong> "Windows 11 Pro" (ou o que preferir).</li>
          <li><strong>Imagem ISO:</strong> Selecione o arquivo .iso que você baixou.</li>
          <li><strong>Tipo e Versão:</strong> Ele deve detectar automaticamente como Windows 11 (64-bit).</li>
        </ul>`,
        tips: ["<strong>Pulo do Gato:</strong> Marque a caixa 'Pular Instalação Desassistida' se quiser configurar o usuário manualmente depois."]
      },
      {
        title: "Hardware (Configurações 'Boas')",
        content: `Para um desempenho fluido, não economize aqui:
        <ul>
          <li><strong>Memória RAM:</strong> No mínimo 4096 MB (4 GB), mas o ideal para o Windows 11 voar são 8192 MB (8 GB).</li>
          <li><strong>Processadores:</strong> Aloque pelo menos 2 CPUs (ou 4, se o seu PC real tiver sobra).</li>
        </ul>`,
        tips: ["<strong>EFI:</strong> Certifique-se de que a opção 'Habilitar EFI' está marcada."]
      },
      {
        title: "O Disco Rígido (HD Dividido)",
        content: `Aqui vamos criar o espaço para o sistema.
        <ul>
          <li>Escolha "Criar um disco rígido virtual agora".</li>
          <li><strong>Tamanho:</strong> Defina pelo menos 80 GB para ter folga.</li>
        </ul>`,
        tips: ["<strong>Dica de Ouro:</strong> Selecione 'Reservado Dinamicamente'. Assim, ele só ocupa espaço no seu HD real conforme você instala coisas na VM."]
      },
      {
        title: "Particionando o HD (Exemplo de Divisão)",
        content: `Após iniciar a VM e chegar na tela de instalação do Windows:
        <ul>
          <li>Escolha "Instalação Personalizada".</li>
          <li>Clique em <strong>Novo</strong> e defina o tamanho para a primeira partição (ex: 51200 MB para 50GB). Clique em Aplicar.</li>
          <li>O espaço restante ficará como "Espaço Não Alocado". Selecione-o, clique em Novo e Aplicar novamente.</li>
        </ul>
        <p>Agora você tem uma partição para o Sistema (C:) e outra para Dados (D:).</p>`,
        tips: []
      },
      {
        title: "Toque Final (Adicionais de Convidado)",
        content: `Depois que o Windows estiver instalado e rodando:
        <ul>
          <li>No menu do VirtualBox, vá em <strong>Dispositivos > Inserir Imagem de CD dos Adicionais de Convidado</strong>.</li>
          <li>Abra o "Este Computador" dentro da VM, entre no drive de CD e execute o instalador.</li>
        </ul>
        <p>Isso habilita o ajuste automático de tela, melhora o driver de vídeo e permite o copiar/colar entre seu PC e a VM.</p>`,
        tips: []
      }
    ],
    quiz: [
      {
        question: "Qual a quantidade mínima de RAM recomendada no tutorial para o Windows 11?",
        options: ["2 GB (2048 MB)", "4 GB (4096 MB)", "8 GB (8192 MB)", "16 GB (16384 MB)"],
        answerIndex: 1,
        explanation: "O tutorial recomenda no mínimo 4096 MB (4 GB) para rodar, embora 8 GB seja o ideal."
      },
      {
        question: "O que são os 'Adicionais de Convidado' (Guest Additions)?",
        options: ["Um antivírus nativo do VirtualBox", "Um pacote de drivers que melhora a integração entre VM e Hospedeiro", "Uma versão especial do Windows 11", "Um software para particionar o disco"],
        answerIndex: 1,
        explanation: "Eles habilitam ajuste de tela, melhoram vídeo e permitem recursos como copiar/colar compartilhado."
      },
      {
        question: "O que faz a opção 'Reservado Dinamicamente' no disco rígido?",
        options: ["Ocupa todo o espaço do HD imediatamente", "Só ocupa espaço no HD real conforme arquivos são gravados na VM", "Cria um backup automático da VM", "Aumenta a velocidade do processador"],
        answerIndex: 1,
        explanation: "Com essa opção, o arquivo de disco cresce conforme o uso, economizando espaço no host inicialmente."
      }
    ]
  },

  {
    id: "pastas-compartilhadas",
    title: "Compartilhar Pastas",
    subtitle: "Entre Windows 11 (VM) e PC real",
    cards: [
      {
        title: "Requisito Obrigatório",
        content: `Antes de qualquer coisa, você precisa ter instalado os <strong>Adicionais de Convidado (Guest Additions)</strong>, como mencionei no tutorial anterior.
        <p>Sem eles, o Windows 11 não conseguirá "enxergar" as pastas do seu PC real.</p>
        <p>Se já instalou e reiniciou a VM, pode seguir para o próximo passo.</p>`,
        tips: []
      },
      {
        title: "Escolhendo a Pasta no Hospedeiro",
        content: `Com a VM ligada (ou desligada), vá no menu superior do VirtualBox:
        <p><strong>Dispositivos > Pastas Compartilhadas > Configurações de Pastas Compartilhadas...</strong></p>
        <ul>
          <li>Clique no ícone de "Pasta com um sinal de +" no canto direito.</li>
          <li>Em <strong>Caminho da Pasta</strong>, selecione a pasta do seu computador real que você quer compartilhar.</li>
        </ul>`,
        tips: []
      },
      {
        title: "Opções de Montagem",
        content: `Ao selecionar a pasta, marque estas três opções:
        <ul>
          <li><strong>Apenas Leitura:</strong> Deixe desmarcado (se quiser mover arquivos da VM para o PC).</li>
          <li><strong>Montar Automaticamente:</strong> Marcado (para a pasta aparecer sempre que ligar a VM).</li>
          <li><strong>Tornar Permanente:</strong> Marcado (para não ter que configurar toda vez).</li>
        </ul>`,
        tips: []
      },
      {
        title: "Localizando a Pasta no Windows 11",
        content: `Agora, dentro da sua máquina virtual com Windows 11:
        <ul>
          <li>Abra o <strong>Explorador de Arquivos</strong> (a pastinha amarela).</li>
          <li>Clique em <strong>Este Computador</strong> na barra lateral.</li>
        </ul>
        <p>A pasta aparecerá em "Locais de Rede", geralmente com uma letra de unidade (ex: Z:) e o nome que você deu.</p>`,
        tips: []
      },
      {
        title: "Dica de Ouro — Arrastar e Soltar",
        content: `Se você quer algo ainda mais rápido que uma pasta fixa:
        <p>Vá em <strong>Dispositivos > Arrastar e Soltar > selecione Bidirecional</strong>.</p>
        <p>Isso permite que você simplesmente arraste um arquivo da sua área de trabalho real para dentro da janela da VM.</p>`,
        tips: []
      }
    ],
    quiz: [
      {
        question: "Onde configuramos a pasta compartilhada no VirtualBox?",
        options: ["Configurações do Windows > Rede", "Dispositivos > Pastas Compartilhadas", "Menu Iniciar > Painel de Controle", "Não é possível compartilhar pastas"],
        answerIndex: 1,
        explanation: "O caminho correto é pelo menu de Dispositivos na janela da VM."
      },
      {
        question: "Quais opções facilitam o uso da pasta compartilhada?",
        options: ["Apenas Leitura e Ocultar", "Desmontar ao Sair", "Montar Automaticamente e Tornar Permanente", "Criptografar Pasta"],
        answerIndex: 2,
        explanation: "Essas opções garantem que a pasta esteja sempre disponível quando você ligar a VM."
      },
      {
        question: "O que o recurso 'Arrastar e Soltar Bidirecional' permite?",
        options: ["Mover arquivos apenas do Host para a VM", "Mover arquivos entre Host e VM em ambos os sentidos", "Mover janelas de lugar", "Compartilhar a área de transferência apenas de texto"],
        answerIndex: 1,
        explanation: "Bidirecional significa que funciona nas duas direções: do seu PC para a VM e vice-versa."
      }
    ]
  },

  // ==========================================================
  // NOVAS UNIDADES
  // ==========================================================

  {
    id: "sobrevivendo-tela-preta-cli",
    title: "Sobrevivendo à Tela Preta (CLI)",
    subtitle: "Terminal/Modo Texto: navegação e gestão básica de arquivos",
    cards: [
      {
        title: "O que é CLI e por que isso importa?",
        content: `
          <p><strong>CLI</strong> significa <em>Command Line Interface</em> (Interface de Linha de Comando).</p>
          <p>É o modo de usar o sistema operacional por comandos, sem depender de janelas, mouse ou interface gráfica.</p>

          <p><strong>Por que isso é essencial?</strong></p>
          <ul>
            <li>Servidores geralmente não têm interface gráfica.</li>
            <li>Você consegue fazer tarefas repetitivas muito mais rápido.</li>
            <li>Você entende melhor como o sistema organiza arquivos e permissões.</li>
            <li>Você ganha autonomia quando a interface gráfica falha.</li>
          </ul>
        `,
        tips: [
          "CLI não é 'coisa antiga': é uma habilidade profissional atual (DevOps, suporte, desenvolvimento e cloud)."
        ]
      },
      {
        title: "Comandos base (o kit de sobrevivência)",
        content: `
          <p>Estes são os comandos mais usados para navegar e organizar arquivos:</p>

          <table style="width:100%; border-collapse: collapse;">
            <thead>
              <tr>
                <th style="border:1px solid #444; padding:8px;">Comando</th>
                <th style="border:1px solid #444; padding:8px;">O que faz</th>
                <th style="border:1px solid #444; padding:8px;">Exemplo</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="border:1px solid #444; padding:8px;"><strong>cd</strong></td>
                <td style="border:1px solid #444; padding:8px;">Muda de diretório</td>
                <td style="border:1px solid #444; padding:8px;">cd Documentos</td>
              </tr>
              <tr>
                <td style="border:1px solid #444; padding:8px;"><strong>dir</strong></td>
                <td style="border:1px solid #444; padding:8px;">Lista arquivos e pastas</td>
                <td style="border:1px solid #444; padding:8px;">dir</td>
              </tr>
              <tr>
                <td style="border:1px solid #444; padding:8px;"><strong>mkdir</strong></td>
                <td style="border:1px solid #444; padding:8px;">Cria uma nova pasta</td>
                <td style="border:1px solid #444; padding:8px;">mkdir Projetos</td>
              </tr>
              <tr>
                <td style="border:1px solid #444; padding:8px;"><strong>copy</strong></td>
                <td style="border:1px solid #444; padding:8px;">Copia arquivos</td>
                <td style="border:1px solid #444; padding:8px;">copy a.txt b.txt</td>
              </tr>
              <tr>
                <td style="border:1px solid #444; padding:8px;"><strong>move</strong></td>
                <td style="border:1px solid #444; padding:8px;">Move arquivos</td>
                <td style="border:1px solid #444; padding:8px;">move a.txt Pasta\\</td>
              </tr>
              <tr>
                <td style="border:1px solid #444; padding:8px;"><strong>ren</strong></td>
                <td style="border:1px solid #444; padding:8px;">Renomeia arquivos</td>
                <td style="border:1px solid #444; padding:8px;">ren antigo.txt novo.txt</td>
              </tr>
              <tr>
                <td style="border:1px solid #444; padding:8px;"><strong>del</strong></td>
                <td style="border:1px solid #444; padding:8px;">Apaga arquivos</td>
                <td style="border:1px solid #444; padding:8px;">del arquivo.txt</td>
              </tr>
              <tr>
                <td style="border:1px solid #444; padding:8px;"><strong>rd</strong></td>
                <td style="border:1px solid #444; padding:8px;">Apaga pastas</td>
                <td style="border:1px solid #444; padding:8px;">rd Pasta</td>
              </tr>
              <tr>
                <td style="border:1px solid #444; padding:8px;"><strong>cls</strong></td>
                <td style="border:1px solid #444; padding:8px;">Limpa a tela</td>
                <td style="border:1px solid #444; padding:8px;">cls</td>
              </tr>
            </tbody>
          </table>

          <p><strong>Nota:</strong> No PowerShell existem comandos equivalentes mais modernos, mas estes do CMD ainda funcionam e são úteis em qualquer Windows.</p>
        `,
        tips: [
          "Use o comando 'cd ..' para voltar uma pasta.",
          "Use 'cd \\' para ir direto para a raiz do disco."
        ]
      },
      {
        title: "Atividade: O Jogo da Navegação Cega",
        content: `
          <p><strong>Objetivo:</strong> aprender navegação e organização sem depender do mouse.</p>

          <p><strong>Regras:</strong></p>
          <ul>
            <li>Proibido usar o mouse.</li>
            <li>Proibido abrir o Explorador de Arquivos.</li>
            <li>Toda a tarefa deve ser feita por CMD ou PowerShell.</li>
          </ul>

          <p><strong>Missão:</strong> criar a estrutura abaixo:</p>
          <pre style="background:#111; padding:12px; border-radius:8px; overflow:auto;">
Projetos
└── 2024
    ├── Arquivos
    ├── Imagens
    └── Relatorios
          </pre>

          <p><strong>Depois:</strong></p>
          <ul>
            <li>Criar 3 arquivos vazios: <code>log1.txt</code>, <code>log2.txt</code>, <code>log3.txt</code></li>
            <li>Mover os logs para a pasta <code>Relatorios</code></li>
            <li>Renomear <code>log3.txt</code> para <code>log_final.txt</code></li>
          </ul>

          <p><strong>Nota:</strong> no CMD você pode criar arquivo simples com:</p>
          <pre style="background:#111; padding:12px; border-radius:8px; overflow:auto;">echo. > log1.txt</pre>
        `,
        tips: [
          "A habilidade mais importante aqui é: sempre saber 'onde você está' antes de executar um comando.",
          "Use 'dir' o tempo todo para confirmar o que existe."
        ]
      },
      {
        title: "Dinâmica: Quem apaga primeiro?",
        content: `
          <p><strong>Objetivo:</strong> comparar produtividade de comandos vs mouse.</p>

          <p><strong>Como funciona:</strong></p>
          <ul>
            <li>O professor entrega uma pasta com 30 arquivos (ex: textos, cópias e arquivos temporários).</li>
            <li>O desafio é renomear, mover e apagar em massa.</li>
          </ul>

          <p><strong>Exemplos de missões:</strong></p>
          <ul>
            <li>Renomear 10 arquivos para o padrão: <code>aluno_01.txt</code>, <code>aluno_02.txt</code>...</li>
            <li>Mover todos os arquivos <code>.txt</code> para uma pasta <code>Textos</code></li>
            <li>Apagar todos os arquivos <code>.tmp</code></li>
          </ul>

          <p><strong>Nota:</strong> essa atividade ensina a ideia de <em>operações em lote</em> (batch), algo muito comum em suporte e automação.</p>
        `,
        tips: [
          "O CMD é mais rápido quando você precisa repetir ações em muitos arquivos.",
          "Cuidado com del: não existe lixeira no terminal. Apagou, apagou."
        ]
      },
      {
        title: "Erros comuns e como não se perder",
        content: `
          <p>Os 3 erros mais comuns de iniciantes no terminal:</p>

          <ol>
            <li>
              <strong>Executar comandos no lugar errado</strong><br/>
              Você acha que está em uma pasta, mas está em outra.
            </li>
            <li>
              <strong>Confundir nome de arquivo com nome de pasta</strong><br/>
              Ex: tentar entrar em um arquivo com <code>cd</code>.
            </li>
            <li>
              <strong>Apagar sem conferir</strong><br/>
              Ex: usar <code>del</code> sem ter certeza do padrão.
            </li>
          </ol>

          <p><strong>Boas práticas:</strong></p>
          <ul>
            <li>Use <code>dir</code> antes e depois de cada ação.</li>
            <li>Use <code>cls</code> para limpar a tela e manter foco.</li>
            <li>Crie uma pasta "Treino" para errar sem medo.</li>
          </ul>
        `,
        tips: [
          "Terminal não é difícil. Ele só não perdoa distração."
        ]
      }
    ],
    quiz: [
      {
        question: "Qual comando muda de diretório no CMD?",
        options: ["dir", "cd", "mkdir", "cls"],
        answerIndex: 1,
        explanation: "O comando cd (change directory) é usado para entrar ou trocar de pasta."
      },
      {
        question: "Qual comando lista arquivos e pastas no diretório atual?",
        options: ["ls", "dir", "tree", "show"],
        answerIndex: 1,
        explanation: "No CMD do Windows, o comando padrão para listar é dir."
      },
      {
        question: "Qual comando cria uma pasta?",
        options: ["mkfile", "mkdir", "create", "newdir"],
        answerIndex: 1,
        explanation: "mkdir significa 'make directory', ou seja, criar diretório (pasta)."
      },
      {
        question: "Qual a principal diferença entre copy e move?",
        options: ["copy apaga o original e move não", "move cria uma cópia extra", "copy duplica e move transfere", "copy só funciona com pastas"],
        answerIndex: 2,
        explanation: "copy cria uma cópia, move transfere o arquivo de um lugar para outro."
      },
      {
        question: "Por que o comando del exige cuidado extra?",
        options: ["Porque ele reinicia o PC", "Porque ele apaga sem passar pela lixeira", "Porque ele só apaga pastas", "Porque ele desliga o terminal"],
        answerIndex: 1,
        explanation: "No terminal, del remove arquivos direto. Não existe recuperação simples como na lixeira."
      }
    ]
  },

  {
    id: "o-ceo-do-sistema-usuarios-permissoes",
    title: "O CEO do Sistema",
    subtitle: "Edição de arquivos, usuários e permissões no Windows",
    cards: [
      {
        title: "A lógica por trás de usuários e permissões",
        content: `
          <p>Em um sistema operacional, <strong>usuário</strong> é quem usa o computador. Já <strong>permissões</strong> definem o que cada usuário pode fazer.</p>

          <p><strong>Exemplo real:</strong></p>
          <ul>
            <li>O diretor pode criar, apagar e modificar arquivos.</li>
            <li>O secretário pode ler e organizar documentos, mas não apagar.</li>
            <li>O estagiário não pode acessar arquivos confidenciais.</li>
          </ul>

          <p><strong>Nota:</strong> isso não é só "organização". É <strong>segurança</strong>.</p>
        `,
        tips: [
          "Permissões evitam vazamento de dados e protegem contra erros humanos."
        ]
      },
      {
        title: "Atividade: O Cenário da Empresa",
        content: `
          <p><strong>Objetivo:</strong> simular uma empresa real dentro do Windows.</p>

          <p><strong>Missão:</strong> criar 3 usuários:</p>
          <ul>
            <li><strong>Diretor</strong></li>
            <li><strong>Secretario</strong></li>
            <li><strong>Estagiario</strong></li>
          </ul>

          <p><strong>Sugestão prática:</strong></p>
          <ul>
            <li>Crie os usuários pelo Painel de Controle ou Configurações do Windows.</li>
            <li>Ou faça via terminal (PowerShell), se o professor quiser avançar o nível.</li>
          </ul>

          <p><strong>Nota:</strong> nomes sem acento ajudam na compatibilidade e evitam erros em scripts.</p>
        `,
        tips: [
          "Evite espaços nos nomes de usuários.",
          "Se estiver em laboratório, use senha simples só para treino."
        ]
      },
      {
        title: "O desafio de permissões (o coração da aula)",
        content: `
          <p><strong>Missão:</strong> criar uma pasta chamada <code>Confidencial</code> e aplicar regras:</p>

          <ul>
            <li><strong>Diretor:</strong> pode tudo (ler, criar, apagar, modificar).</li>
            <li><strong>Secretario:</strong> pode apenas <strong>ler</strong>.</li>
            <li><strong>Estagiario:</strong> não pode nem <strong>ver</strong> a pasta.</li>
          </ul>

          <p><strong>Nota importante:</strong></p>
          <p>No Windows, permissões são aplicadas via <strong>NTFS</strong>.</p>

          <p><strong>Como fazer (visão prática):</strong></p>
          <ol>
            <li>Clique com botão direito na pasta > Propriedades.</li>
            <li>Aba <strong>Segurança</strong>.</li>
            <li>Editar permissões e remover herança se necessário.</li>
          </ol>

          <p><strong>O que o aluno aprende aqui:</strong></p>
          <ul>
            <li>Que permissões são por usuário/grupo.</li>
            <li>Que o Windows tem herança (permissão herdada do pai).</li>
            <li>Que negar acesso é diferente de "não dar acesso".</li>
          </ul>
        `,
        tips: [
          "Se o aluno errar e se trancar fora da pasta, o administrador pode recuperar.",
          "Trabalhar com permissões ensina responsabilidade: é o tipo de erro que derruba empresas reais."
        ]
      },
      {
        title: "Edição de arquivos via terminal (documentação e logs)",
        content: `
          <p>Além de permissões, um administrador precisa <strong>documentar</strong> o que fez.</p>

          <p><strong>Missão:</strong> criar um arquivo chamado <code>log_criacao.txt</code> com informações:</p>
          <ul>
            <li>Quem criou os usuários</li>
            <li>Quando criou</li>
            <li>Quais permissões foram aplicadas</li>
          </ul>

          <p><strong>Exemplo de conteúdo do log:</strong></p>
          <pre style="background:#111; padding:12px; border-radius:8px; overflow:auto;">
Data: 19/02/2026
Usuarios criados:
- Diretor
- Secretario
- Estagiario

Pasta: Confidencial
Permissoes:
- Diretor: Controle total
- Secretario: Leitura
- Estagiario: Sem acesso
          </pre>

          <p><strong>Como editar:</strong></p>
          <ul>
            <li>CMD: <code>notepad log_criacao.txt</code></li>
            <li>PowerShell: <code>notepad.exe log_criacao.txt</code></li>
          </ul>

          <p><strong>Nota:</strong> logs são uma prática profissional (auditoria).</p>
        `,
        tips: [
          "Em TI, 'o que não está documentado' é tratado como 'não foi feito'."
        ]
      },
      {
        title: "O conceito de grupos (atalho profissional)",
        content: `
          <p>Em empresas, raramente você configura permissão usuário por usuário.</p>
          <p>O padrão profissional é:</p>

          <ul>
            <li>Criar grupos (ex: Administracao, Financeiro, Estagiarios)</li>
            <li>Dar permissões ao grupo</li>
            <li>Colocar os usuários dentro do grupo</li>
          </ul>

          <p><strong>Por que isso é melhor?</strong></p>
          <ul>
            <li>Se entrar alguém novo, basta colocar no grupo.</li>
            <li>Evita erro de configuração individual.</li>
            <li>Escala para empresas grandes.</li>
          </ul>

          <p><strong>Nota:</strong> esse é o mesmo conceito usado em Active Directory.</p>
        `,
        tips: [
          "Permissões em grupo é o que separa um usuário comum de um administrador de verdade."
        ]
      }
    ],
    quiz: [
      {
        question: "Qual é o objetivo das permissões no sistema operacional?",
        options: ["Deixar o PC mais rápido", "Evitar vírus automaticamente", "Controlar o que cada usuário pode acessar ou fazer", "Aumentar a memória RAM"],
        answerIndex: 2,
        explanation: "Permissões existem para controlar acesso e ações, garantindo segurança e organização."
      },
      {
        question: "O que significa uma pasta estar protegida por permissões NTFS?",
        options: ["Ela só abre na internet", "Ela depende do sistema de arquivos do Windows para controlar acesso", "Ela fica invisível para todos", "Ela vira uma pasta compactada"],
        answerIndex: 1,
        explanation: "NTFS é o sistema de arquivos do Windows que permite controle avançado de permissões."
      },
      {
        question: "Qual a diferença entre 'não dar permissão' e 'negar permissão'?",
        options: ["Nenhuma, é igual", "Negar permissão tem prioridade e bloqueia mesmo se existir outra permissão", "Negar permissão só funciona para administrador", "Não dar permissão apaga a pasta"],
        answerIndex: 1,
        explanation: "Negar permissão é mais forte: ela bloqueia mesmo se o usuário receber permissão por outro grupo."
      },
      {
        question: "Qual é uma boa prática profissional para gerenciar permissões em empresas?",
        options: ["Dar controle total para todo mundo", "Criar permissões usuário por usuário", "Usar grupos e aplicar permissões ao grupo", "Desativar senhas"],
        answerIndex: 2,
        explanation: "O padrão corporativo é usar grupos para facilitar e reduzir erros."
      },
      {
        question: "Por que criar logs (documentação) é importante?",
        options: ["Porque deixa o computador mais bonito", "Porque logs servem para auditoria e rastreio do que foi feito", "Porque logs impedem vírus", "Porque logs aumentam a internet"],
        answerIndex: 1,
        explanation: "Logs são essenciais para auditoria, manutenção e comprovação do que foi configurado."
      }
    ]
  },

  {
    id: "pe-boi-bastidores-sistema",
    title: "Nos Bastidores do Sistema",
    subtitle: "Ferramentas do sistema, desempenho, boot e recuperação",
    cards: [
      {
        title: "O que são 'ferramentas do sistema'?",
        content: `
          <p>Ferramentas do sistema são recursos do Windows usados para:</p>
          <ul>
            <li>Identificar travamentos e lentidão</li>
            <li>Gerenciar processos</li>
            <li>Controlar inicialização</li>
            <li>Diagnosticar falhas</li>
            <li>Recuperar o sistema</li>
          </ul>

          <p><strong>Nota:</strong> é aqui que você começa a agir como suporte técnico e administrador.</p>
        `,
        tips: [
          "Essa unidade é o tipo de conhecimento que resolve problema real em laboratório e empresa."
        ]
      },
      {
        title: "Atividade: O Perito em Performance (processos vilões)",
        content: `
          <p><strong>Objetivo:</strong> descobrir o que está consumindo CPU, RAM e disco.</p>

          <p><strong>Ferramentas:</strong></p>
          <ul>
            <li><strong>Gerenciador de Tarefas</strong> (Ctrl + Shift + Esc)</li>
            <li><strong>Monitor de Recursos</strong> (aba Desempenho > Abrir Monitor de Recursos)</li>
          </ul>

          <p><strong>Missão:</strong></p>
          <ul>
            <li>Abrir 5 programas ao mesmo tempo (ex: navegador com várias abas, Word, Excel, etc.)</li>
            <li>Identificar qual processo mais consome CPU</li>
            <li>Identificar qual processo mais consome RAM</li>
            <li>Identificar qual processo mais consome disco</li>
          </ul>

          <p><strong>Nota:</strong> CPU alta pode travar, RAM alta pode engasgar, disco alto pode deixar o PC lento mesmo com CPU baixa.</p>
        `,
        tips: [
          "Nem todo processo com nome estranho é vírus. Muitos são do próprio Windows.",
          "Encerrar processo errado pode derrubar o sistema ou fechar programas importantes."
        ]
      },
      {
        title: "Desabilitando programas da inicialização (boot mais rápido)",
        content: `
          <p>Um dos motivos mais comuns do Windows demorar para iniciar é:</p>
          <p><strong>programas demais carregando junto com o sistema</strong>.</p>

          <p><strong>Como fazer:</strong></p>
          <ol>
            <li>Abra o Gerenciador de Tarefas</li>
            <li>Vá na aba <strong>Inicializar</strong></li>
            <li>Veja o <strong>Impacto na Inicialização</strong></li>
            <li>Desabilite programas que não precisam iniciar com o Windows</li>
          </ol>

          <p><strong>Exemplos de programas que geralmente podem ser desabilitados:</strong></p>
          <ul>
            <li>Spotify</li>
            <li>Discord</li>
            <li>Teams (dependendo do uso)</li>
            <li>Launchers de jogos</li>
          </ul>

          <p><strong>Nota:</strong> desabilitar não desinstala. Apenas impede que inicie automaticamente.</p>
        `,
        tips: [
          "Não desabilite drivers, áudio, touchpad ou itens do sistema se não tiver certeza.",
          "Essa prática é comum em suporte técnico para melhorar desempenho rapidamente."
        ]
      },
      {
        title: "O Ritual de Inicialização: Normal vs Modo de Segurança",
        content: `
          <p>Quando o Windows não inicia corretamente, o técnico precisa entender os modos de boot.</p>

          <p><strong>Dois modos principais:</strong></p>
          <ul>
            <li><strong>Inicialização Normal:</strong> carrega tudo (drivers, serviços, programas).</li>
            <li><strong>Modo de Segurança:</strong> carrega apenas o essencial para diagnóstico.</li>
          </ul>

          <p><strong>Para que serve o Modo de Segurança?</strong></p>
          <ul>
            <li>Remover programas problemáticos</li>
            <li>Reverter drivers</li>
            <li>Rodar antivírus</li>
            <li>Corrigir falhas de inicialização</li>
          </ul>

          <p><strong>Nota:</strong> em aulas, a parte de BIOS/UEFI pode ser explicada de forma teórica (sem alterar configurações reais).</p>
        `,
        tips: [
          "Modo de Segurança é como 'ligar o Windows em modo diagnóstico'."
        ]
      },
      {
        title: "Simulação de erro: quando o sistema não inicia",
        content: `
          <p><strong>Objetivo:</strong> aprender o que fazer quando o Windows falha no boot.</p>

          <p><strong>O que o aluno deve saber:</strong></p>
          <ul>
            <li>O Windows possui <strong>Ponto de Restauração</strong></li>
            <li>Existe o <strong>Reparo de Inicialização</strong></li>
            <li>Existe o <strong>Ambiente de Recuperação (WinRE)</strong></li>
          </ul>

          <p><strong>Simulação segura (sem quebrar nada):</strong></p>
          <ul>
            <li>Mostrar como acessar as opções avançadas de inicialização</li>
            <li>Explicar o que cada opção faz</li>
            <li>Explicar o fluxo profissional de diagnóstico</li>
          </ul>

          <p><strong>Nota profissional:</strong></p>
          <p>O técnico não tenta "adivinhar". Ele testa hipóteses: driver, serviço, software, disco, bootloader.</p>
        `,
        tips: [
          "Nunca formate como primeira solução. Formatar é último recurso.",
          "O aluno deve aprender a pensar como diagnóstico, não como tentativa e erro."
        ]
      }
    ],
    quiz: [
      {
        question: "Qual atalho abre o Gerenciador de Tarefas diretamente?",
        options: ["Ctrl + Alt + Del", "Ctrl + Shift + Esc", "Alt + Tab", "Windows + D"],
        answerIndex: 1,
        explanation: "Ctrl + Shift + Esc abre o Gerenciador de Tarefas diretamente."
      },
      {
        question: "Qual item geralmente causa lentidão na inicialização do Windows?",
        options: ["Ter muitas pastas no desktop", "Ter muitos programas configurados para iniciar junto com o sistema", "Ter um mouse sem fio", "Ter arquivos MP3"],
        answerIndex: 1,
        explanation: "Programas na inicialização aumentam o tempo de boot e consomem recursos."
      },
      {
        question: "O que é o Modo de Segurança?",
        options: ["Um modo para jogar", "Um modo que carrega apenas o essencial para diagnóstico", "Um modo que aumenta o FPS", "Um modo que remove vírus automaticamente"],
        answerIndex: 1,
        explanation: "O Modo de Segurança inicia o Windows com o mínimo necessário para detectar problemas."
      },
      {
        question: "Qual ferramenta ajuda a analisar consumo de CPU, RAM e Disco em detalhes?",
        options: ["Paint", "Monitor de Recursos", "Calculadora", "Windows Update"],
        answerIndex: 1,
        explanation: "O Monitor de Recursos mostra consumo detalhado por processos, rede, disco e memória."
      },
      {
        question: "Qual é a postura profissional correta quando o sistema não inicia?",
        options: ["Formatar imediatamente", "Desligar e desistir", "Testar hipóteses com ferramentas de recuperação", "Trocar o monitor"],
        answerIndex: 2,
        explanation: "O correto é diagnosticar: usar modo de segurança, restauração, reparo e análise de causa."
      }
    ]
  }


];
