
/**Scripts personalizados: Utilize o NPM para criar e executar scripts personalizados para automatizar tarefas do seu projeto.

Olá, pessoal! Hoje temos uma aula muito interessante pela frente. Vamos falar sobre scripts NPM, uma ferramenta poderosa que pode tornar sua vida de desenvolvedor muito mais fácil. Vamos abordar o que são scripts NPM, como você pode criar seus próprios scripts personalizados e até como integrar ferramentas externas, como o ESLint, diretamente nos seus scripts. Então, se você quer automatizar tarefas e tornar seu fluxo de trabalho mais eficiente, essa aula é para você!

O Que São Scripts NPM?
Scripts NPM são, basicamente, comandos que você pode salvar no seu arquivo package.json, permitindo que você automatize uma série de tarefas. Eles são uma parte fundamental do ecossistema NPM e são incrivelmente úteis para tarefas como construção de código, teste, implantação e muito mais.

Diferença entre Scripts Personalizados e Scripts Pré-definidos
Agora, você deve estar se perguntando: “Existem diferentes tipos de scripts NPM?” A resposta é sim! Há scripts pré-definidos que vêm com pacotes NPM. Por exemplo, quando você instala um pacote como o React, ele vem com scripts pré-definidos para iniciar um servidor de desenvolvimento, construir o projeto, entre outros.

Mas a beleza dos scripts NPM está na sua capacidade de criar seus próprios scripts personalizados. Isso significa que você pode escrever um comando personalizado para fazer praticamente qualquer coisa que você queira, desde limpar sua pasta de build até rodar todos os seus testes de unidade com um único comando.

Criando Scripts Personalizados
Então, como você cria um script personalizado? É mais fácil do que você imagina! Tudo o que você precisa fazer é abrir o seu arquivo package.json e adicionar uma nova entrada na seção scripts. Vou mostrar como fazer isso agora.

Exemplo Prático em um Projeto JavaScript
Suponha que você queira criar um script para executar todos os seus testes de unidade. Você pode fazer algo assim:

1
2
3
4
5
6
7
{
  "name": "meu-projeto",
  "version": "1.0.0",
  "scripts": {
    "test": "jest"
  }
}
Neste exemplo, adicionamos um script chamado test que executa o comando jest.

Para executar o script que acabamos de criar, você abriria o terminal, navegaria até a pasta do seu projeto e digitaria:

1
npm run test
Isso executaria o comando jest, rodando todos os seus testes de unidade. E a melhor parte é que você pode criar quantos scripts personalizados quiser, para fazer qualquer coisa que você precise.

Por exemplo, se você quiser um script para limpar sua pasta de build, você poderia adicionar o seguinte ao seu package.json:

1
2
3
4
5
{
  "scripts": {
    "clean": "rm -rf ./build"
  }
}
E para executá-lo, você usaria:

1
npm run clean
Se você quiser um script para limpar sua pasta build para Windows você poderia adicionar o seguinte ao seu package.json:

1
mdir /s /q .\build
Isso removeria a pasta de build, ajudando você a manter seu projeto limpo e organizado.

Espero que você esteja começando a ver o quão poderosos e úteis os scripts NPM podem ser. Eles podem realmente automatizar muitas das tarefas repetitivas que você faz todos os dias, tornando sua vida muito mais fácil.

Uso de Variáveis de Ambiente
Variáveis de ambiente são extremamente úteis para configurar diferentes aspectos do seu projeto dependendo do ambiente em que ele está rodando. Por exemplo, você pode ter uma URL de API diferente para desenvolvimento e produção. Como você gerencia isso? Variáveis de ambiente ao resgate!

Como e Por Que Usar Variáveis de Ambiente
Para usar variáveis de ambiente em seus scripts NPM, você pode utilizar o env para definir variáveis específicas para cada ambiente. Vamos criar scripts separados para desenvolvimento e produção:

1
2
3
4
5
6
{
  "scripts": {
    "start:dev": "NODE_ENV=development node app.js",
    "start:prod": "NODE_ENV=production node app.js"
  }
}
Agora, quando você rodar npm run start:dev, o Node.js saberá que você está em um ambiente de desenvolvimento. Da mesma forma, npm run start:prod definirá o ambiente como produção.

Integrando Ferramentas Externas
Você pode integrar uma variedade de ferramentas externas diretamente nos seus scripts NPM. Isso é especialmente útil para coisas como linting, formatação de código, e testes.

Uso do ESLint como Exemplo
Vamos usar o ESLint como exemplo. Primeiro, você instalaria o ESLint no seu projeto:

1
npm install eslint --save-dev
Depois, você adicionaria um novo script no seu package.json para rodar o ESLint:

1
2
3
4
5
{
  "scripts": {
    "lint": "eslint ./src"
  }
}
Agora, sempre que você quiser verificar se o seu código está seguindo as diretrizes de estilo, basta rodar npm run lint.

E aí está, pessoal! Hoje nós cobrimos bastante terreno. Aprendemos o que são scripts NPM, como criar e executar nossos próprios scripts personalizados, e até como integrar ferramentas externas como o ESLint. Também mergulhamos no uso de variáveis de ambiente para tornar nossos projetos mais flexíveis.

Scripts NPM são uma ferramenta poderosa que todo desenvolvedor deve saber como usar. Eles podem economizar muito do seu tempo e esforço, automatizando tarefas que você faria manualmente.

 */