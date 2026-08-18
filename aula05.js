
/** Versionamento semântico: Entenda os princípios do versionamento semântico e como aplicá-los aos seus pacotes.

Hoje, vamos falar sobre um tópico crucial para qualquer desenvolvedor: o Versionamento Semântico. Vamos entender o que é, por que é importante e como você pode aplicá-lo em seus próprios projetos. Além disso, vamos ver como o NPM se integra com o versionamento semântico e como você pode usar comandos NPM para gerenciar as versões do seu projeto.

O Que é Versionamento Semântico?
Versionamento Semântico é uma abordagem padronizada para atribuir versões aos seus projetos de software. Mas por que isso é tão importante? Bem, imagine trabalhar em um projeto com várias pessoas e cada uma delas usando versões diferentes de uma biblioteca. Confuso, certo? O versionamento semântico ajuda a evitar esse tipo de confusão, garantindo que todos no projeto estejam na mesma página.

O versionamento semântico segue um conjunto específico de regras e estruturas que tornam o processo de atualização e manutenção muito mais gerenciável. Ele é especialmente útil em projetos grandes e complexos, mas também pode ser aplicado em projetos menores para manter tudo organizado desde o início.

Estrutura de uma Versão Semântica
Agora que você já sabe o que é o versionamento semântico, vamos entender sua estrutura básica. Uma versão semântica é geralmente representada por três números separados por pontos, como “1.5.3”. Esses números têm nomes específicos:

Major: É o primeiro número e indica mudanças que afetam o codigo de forma estrutural, tornando-o incompativel com a versão anterior e exige que o codigo de quem está utilizando seja alterado.
Minor: É o segundo número e representa novas funcionalidades que são compatíveis com versões anteriores.
Patch: É o terceiro número e se refere a correções de bugs que não afetam a compatibilidade.
Então, se você ver uma versão como “2.3.4”, o “2” é o Major, o “3” é o Minor e o “4” é o Patch. Cada um desses números tem um significado muito específico e é crucial para entender o que está acontecendo no projeto.

Regras do Versionamento Semântico
Entender quando incrementar esses números é crucial. Vamos às regras básicas:

Incrementar o Major: Quando você faz mudanças incompatíveis na API. Isso significa que o código que depende da versão anterior provavelmente quebrará.
Incrementar o Minor: Quando você adiciona funcionalidades de uma maneira que seja compatível com as versões anteriores. Isso significa que seu novo recurso não vai quebrar os projetos que usam versões antigas.
Incrementar o Patch: Quando você faz correções de bugs que são compatíveis com as versões anteriores. Isso é para aquelas pequenas mudanças que corrigem erros mas não afetam a funcionalidade geral.
Por exemplo, se você corrigir um bug e não afetar nada mais, você incrementa o Patch. Se você adicionar um novo recurso que não quebra a compatibilidade, você incrementa o Minor. E se você fizer uma grande mudança que torna o código incompatível com a versão anterior, você incrementa o Major.

Exemplo Prático
Então, como aplicamos tudo isso na prática? Vamos fazer um exemplo juntos. Imagine que você tem um projeto e você deseja versionar ele com a versao 1.0.0.

1
npm version major
mas você acabou de corrigir um bug menor. Nesse caso, você incrementaria o número do Patch, tornando a nova versão “1.0.1”.

1
npm version patch
Agora, digamos que você adicionou uma nova funcionalidade que não quebra a compatibilidade. Você incrementaria o Minor, resultando na versão “1.2.0”.

1
npm version minor
quando você atualiza a minor a patch 0, e da mesmoa forma quando você ajualiza a major a minor e a patch também zeram.

então se você fizesse uma mudança que quebra a compatibilidade? Nesse caso, você incrementaria o Major, e a nova versão seria “2.0.0”.

1
npm version patch
Versionamento Semântico e NPM
Você deve estar se perguntando: “Como isso se relaciona com o NPM?” Bem, o NPM adota o versionamento semântico de forma muito rigorosa. Quando você publica um pacote ou instala uma dependência, o NPM leva em consideração a versão semântica para garantir compatibilidade.

Por exemplo, se você especificar uma dependência como "^1.2.3" em seu package.json, o NPM entenderá que ele pode atualizar automaticamente para qualquer versão Minor ou Patch mais recente, mas não para uma nova versão Major, pois isso poderia quebrar seu projeto.

Isso torna o gerenciamento de pacotes e dependências muito mais previsível e é uma das razões pelas quais o NPM é tão poderoso e popular.

Alias, Você não está limitado a deixar o NPM decidir qual versão instalar. Se você quiser especificar uma versão exata de um pacote, pode fazer isso facilmente. Por exemplo, se você quiser instalar a versão 1.2.3 do pacote Lodash, você usaria o seguinte comando:

1
npm install lodash@1.2.3
Isso instalará exatamente a versão 1.2.3 do Lodash, independentemente de versões mais recentes estarem disponíveis.

Da mesma forma, se você já tem um pacote instalado e quer atualizá-lo para uma versão específica, você pode fazer isso com o mesmo comando, especificando a versão desejada.

Isso é extremamente útil quando você precisa de uma funcionalidade que só está disponível em uma versão específica, ou quando uma versão mais recente tem um bug que afeta seu projeto ou quando você quer garantir que o ambiente de produção vai instalar a mesma versão que você utilizou no desenvolvimento para garantir que o código será sempre o mesmo.

Versões e Deploy
Agora que você entende o versionamento semântico, como isso se relaciona com o deploy de seu projeto? Bem, cada vez que você faz um deploy, é uma boa prática atualizar a versão do seu projeto de acordo com as mudanças feitas. Isso não só ajuda a manter um histórico claro de quais mudanças foram feitas, mas também facilita o rollback para versões anteriores em caso de problemas.

Por exemplo, se você está prestes a fazer um deploy com uma nova funcionalidade que não quebra a compatibilidade, você incrementaria o número Minor e faria o deploy da nova versão. Isso ajuda a equipe a entender que uma nova funcionalidade foi adicionada, sem afetar as funcionalidades existentes.

Nesta aula, você aprendeu os fundamentos do versionamento semântico e como ele é crucial para o gerenciamento eficaz de pacotes e dependências em seus projetos. Abordamos a estrutura de uma versão semântica, quando e como incrementar as diferentes partes da versão, e como isso se aplica ao ecossistema do NPM. Também discutimos a relação entre versionamento e deploy, algo que você usará frequentemente em sua carreira de desenvolvedor.

*/