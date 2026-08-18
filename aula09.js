
/**NPM scripts como tarefas de construção: Utilize o NPM para criar tarefas de construção (build) para seu projeto.

Hoje temos uma aula super interessante pela frente. Vamos falar sobre como utilizar o NPM para criar tarefas de construção, também conhecidas como “build tasks”, para o seu projeto. Isso é algo que pode economizar muito do seu tempo e também ajudar a manter a qualidade do seu código. Então, se você já se perguntou como automatizar tarefas como minificação, compilação e até mesmo deploy, você está no lugar certo!

O Que São Tarefas de Construção?
Mas antes de mergulharmos nos detalhes, vamos entender o que são essas tarefas de construção. Basicamente, são processos automatizados que preparam o seu código para o ambiente de produção. Isso pode incluir coisas como compilar código-fonte, minificar arquivos CSS e JavaScript, e até mesmo rodar testes automatizados.

A importância dessas tarefas é imensa. Imagine ter que fazer todas essas coisas manualmente toda vez que você quiser fazer um deploy. Não só seria tedioso, mas também propenso a erros. Automatizar essas tarefas não só acelera o ciclo de desenvolvimento, mas também ajuda a garantir que seu código atenda a certos padrões de qualidade antes de ser lançado no mundo real.

Utilizando NPM para Tarefas de Construção
Agora que já sabemos o que são tarefas de construção e por que elas são importantes, vamos ver como podemos usar o NPM para criar nossos próprios scripts de construção. Tudo começa com o nosso querido package.json. Dentro deste arquivo, você pode definir uma série de scripts que podem ser executados diretamente do terminal.

Exemplo Prático em um Projeto JavaScript
Vamos supor que você tenha um projeto JavaScript e queira minificar seu arquivo JavaScript antes de enviar para produção. Você pode criar um script de construção assim:

1
2
3
4
5
{
  "scripts": {
    "build": "uglify-js src/main.js -o dist/main.min.js"
  }
}
Depois, basta rodar npm run build no terminal, e o NPM cuidará do resto. Simples, não é?

Adaptando Scripts para Diferentes Ambientes
Mas e se você tiver diferentes configurações para ambientes de desenvolvimento, teste e produção? O NPM também pode lidar com isso através do uso de variáveis de ambiente.

Utilização de Variáveis de Ambiente para Criar Scripts Adaptáveis
Você pode usar variáveis de ambiente para adaptar seu script de construção. Por exemplo:

1
2
3
4
5
{
  "scripts": {
    "build": "webpack --mode $NODE_ENV"
  }
}
Neste exemplo, o script de construção usa a variável de ambiente NODE_ENV para determinar o modo de construção do Webpack.

Exemplo de Como Gerar Pacotes para Ambientes de Desenvolvimento, Teste e Produção
Para gerar pacotes específicos para cada ambiente, você pode fazer algo assim:

1
2
3
4
5
6
7
8
# Para ambiente de desenvolvimento
NODE_ENV=development npm run build
 
# Para ambiente de teste
NODE_ENV=test npm run build
 
# Para ambiente de produção
NODE_ENV=production npm run build
Dessa forma, você pode ter um único script de construção que se adapta a diferentes necessidades, tornando seu processo de desenvolvimento e deploy muito mais eficiente e menos propenso a erros.

Integração com Sistemas de Integração Contínua
Scripts de construção não vivem isolados; eles são uma parte crucial de qualquer pipeline de CI/CD (Integração Contínua/Entrega Contínua). Quando você configura uma ferramenta de CI como Jenkins, GitHub Actions ou GitLab CI, esses scripts são os comandos que você vai executar para construir seu projeto automaticamente.

Como os Scripts de Construção se Integram com Ferramentas de CI/CD
Basicamente, você configura sua ferramenta de CI para executar npm run build ou qualquer outro script que você tenha definido em seu package.json. Isso garante que o mesmo processo de construção seja usado tanto localmente quanto no ambiente de CI, mantendo tudo consistente.

Práticas Recomendadas
Escrever scripts de construção é uma arte em si, e como qualquer arte, há melhores práticas que você deve seguir:

Mantenha-os Simples: Scripts complexos são difíceis de manter e debugar.
Documente: Comente seu package.json ou mantenha uma documentação separada para explicar o que cada script faz.
Seja Consistente: Use convenções de nomenclatura e estrutura que sejam fáceis de entender e seguir.
Teste Localmente: Sempre teste seus scripts localmente antes de integrá-los ao pipeline de CI/CD.
Nesta aula, você aprendeu o que são tarefas de construção e como você pode usar o NPM para criar seus próprios scripts de construção. Também abordamos como adaptar esses scripts para diferentes ambientes e como eles se integram em um pipeline de CI/CD. Com essas habilidades, você está bem equipado para automatizar muitas das tarefas repetitivas envolvidas no desenvolvimento de software, tornando todo o processo mais eficiente.

 */