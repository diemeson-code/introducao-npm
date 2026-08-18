
/**Instalação e configuração do NPM: Como instalar o NPM e configurar suas opções de forma adequada.

Hoje, nosso foco será na instalação e configuração do NPM. Mas antes de chegarmos lá, é crucial que tenhamos o Node.js instalado em nossos sistemas. Isso porque o Node.js é um pré-requisito para o NPM, e ao instalar o Node.js, o NPM também será instalado automaticamente. Vamos abordar uma instalação geral do Node passo a passo. Além disso, aprenderemos como verificar se o NPM foi instalado corretamente e como fazer algumas configurações básicas.

O Node.js é uma plataforma de execução de JavaScript que nos permite executar código JavaScript fora de um navegador. Importante ressaltar que, ao instalar o Node.js, o NPM será instalado automaticamente como parte do pacote. Portanto, não há necessidade de instalar o NPM separadamente.

Passos para instalar o Node.js
Acesse o site oficial do Node.js para baixar o instalador: Site Oficial do Node.js
Escolha a versão que é compatível com seu sistema operacional (De preferência a LTS Long Term Support).
Baixe o instalador e siga as instruções na tela para instalar o Node.js.
Após a instalação, reinicie o terminal (ou prompt de comando).
Site oficial para download do Node.js
Para baixar o Node.js, visite o Site Oficial do Node.js. Lá você encontrará versões para diferentes sistemas operacionais e também a documentação oficial.

Após a instalação do Node.js e, consequentemente, do NPM, é importante verificar se ambos foram instalados corretamente. Para isso, abra o terminal (ou prompt de comando) e execute os seguintes comandos:

Para verificar a versão do Node.js: node -v
Para verificar a versão do NPM: npm -v
Se ambos os comandos retornarem uma versão, isso indica que a instalação foi bem-sucedida.

Configurações Básicas do NPM
Configuração do arquivo package.json e inicializando o projeto
O arquivo package.json é o coração de qualquer projeto que utiliza o NPM. Ele contém metadados sobre o projeto e lista todas as dependências. Para criar um arquivo package.json, execute o comando npm init e siga as instruções.

Atualização do NPM
Como atualizar o NPM para uma versão mais recente
Manter o NPM atualizado é importante para aproveitar os novos recursos e correções de bugs. Para atualizar o NPM para a versão mais recente, execute o seguinte comando no terminal: npm install -g npm@latest

Com esses fundamentos, você está bem preparado para as próximas aulas, onde vamos nos aprofundar ainda mais no universo do NPM.

 */