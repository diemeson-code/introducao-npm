
/**Comandos essenciais do NPM: Conheça os comandos mais importantes do NPM, como instalar, atualizar e remover pacotes.

Na aula de hoje, vamos nos aprofundar ainda mais no universo do NPM. Na última aula, falamos sobre como instalar pacotes, e hoje vamos aprender outros comandos essenciais que vão tornar sua vida de desenvolvedor muito mais fácil. Então, pegue uma xícara de café e vamos começar!

Atualizando Pacotes com npm update
Você já se viu em uma situação onde precisava atualizar um pacote para a versão mais recente? Talvez para corrigir um bug ou aproveitar um novo recurso? É aqui que o comando npm update entra em cena. Este comando é sua ferramenta para manter seus pacotes sempre atualizados, mas de uma forma controlada, respeitando as regras definidas no seu package.json.

Como usar
Vamos fazer isso juntos. Abra o terminal e digite npm update nome-do-pacote. Isso vai atualizar o pacote para a versão mais recente, de acordo com as regras do seu package.json.

Exemplo Prático: Suponhamos que você queira atualizar o pacote Lodash. Abra o terminal, navegue até a pasta do seu projeto e digite:

1
npm update lodash
E pronto! O NPM vai cuidar de tudo para você.

Agora, uma dica rápida. Se você quiser atualizar todos os pacotes globais, você pode usar a flag --global. Assim:

1
npm update -g
Isso vai atualizar todos os pacotes que você instalou globalmente.

Removendo Pacotes com npm uninstall
O que é e quando usar
Às vezes, você percebe que um pacote que você instalou não é mais necessário. Ou talvez você queira fazer uma limpeza no seu projeto. É aí que o comando npm uninstall se torna útil. Ele remove pacotes que você não precisa mais.

Como usar
É muito simples. Abra o terminal e digite npm uninstall nome-do-pacote. Isso vai remover o pacote e suas dependências.

Exemplo Prático: Vamos dizer que você não precisa mais do pacote Lodash. Basta digitar:

1
npm uninstall lodash
E voilà, o pacote foi removido!

Se você também quiser remover a referência do pacote no seu package.json, você pode usar a flag --save:

1
npm uninstall lodash --save
Listando Pacotes com npm list
O que é e quando usar
Quer ter uma visão geral de todos os pacotes instalados no seu projeto? O comando npm list é o que você precisa. Ele exibe uma árvore de todos os pacotes e suas dependências.

Como usar
Simplesmente digite npm list no terminal.

1
npm list
Você verá uma lista de todos os pacotes instalados e suas dependências.

Se você quiser ver apenas os pacotes de nível superior, use a flag --depth=0:

1
npm list --depth=0
Outros Comandos Úteis
npm init: Este comando nós ja vimos anteriormente, ele inicia um novo projeto e cria um package.json. Muito útil quando você está começando um projeto do zero.
npm audit: esse nós tambem ja vimos de forma superficial, Este comando verifica vulnerabilidades nos pacotes instalados. Se encontrar algo, ele te avisa!
npm run: Nós vamos ver em detalhes mais pra frente em uma aula exclusiva, mas este comando executa um script definido no seu package.json. É uma forma poderosa de automatizar tarefas no seu projeto.
Agora você conhece alguns dos comandos mais importantes do NPM. Com essas ferramentas em mãos, você está bem equipado para gerenciar seus projetos de forma eficaz. Na próxima aula, vamos nos aprofundar ainda mais, então espero você lá!

 */