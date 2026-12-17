---
title: "Comando VIEW (VISTA) no AutoCAD: vistas isométricas"
metaTitle: "Vista isométrica e nomeada no AutoCAD: VISTA"
description: "Como o VIEW do AutoCAD em português, VISTA (V), salva e restaura vistas nomeadas e gira para as ortogonais e isométricas, e o UCS de cada uma. Teste grátis."
figure: "Um bloco em degraus desenhado em planta: -VISTA e Isométrico SO, e ele é visto do sudoeste e de cima, no estilo visual Oculto."
sourceHash: "6fdc0c0810f8"
---

O VIEW, VISTA no AutoCAD em português, gira a vista para uma das dez vistas predefinidas do AutoCAD, seis ortogonais, que olham de frente para um lado do modelo, e quatro isométricas, que olham de cima a partir de um canto, e guarda vistas suas por nome, para voltar a elas. Nada no desenho se move. O VISTA executa o <Command id="-VIEW" />, a forma de linha de comando: o seu primeiro prompt lista <Keyword id="?" />, <Keyword id="Delete" />, <Keyword id="Orthographic" />, <Keyword id="Restore" />, <Keyword id="Save" />, <Keyword id="sEttings" /> e <Keyword id="Window" />, e ele também aceita diretamente o nome de uma vista predefinida, como os menus do AutoCAD respondem: <Command id="-VIEW" />, depois <Keyword id="SWiso" />. Cada vista predefinida enquadra o desenho inteiro e diz <Message id="regeneratingModel" />.

Os controles de vista, no canto superior esquerdo do desenho, listam as mesmas dez vistas e executam o <Command id="-VIEW" />, e as faces e os cantos do ViewCube também giram para elas, deixando o UCS como está. Cada VISTA é um passo de desfazer, então o <Command id="U" /> devolve a vista, com o UCS que ela definiu, e desfaz uma vista salva ou excluída. As vistas nomeadas são salvas no desenho, e na tabela de vistas de um DXF. Digitado com um apóstrofo dentro de outro comando, ele salva e lista, e restaura uma vista que olha na mesma direção; uma que gira a vista recusa com <Message id="requiresRegen" />. O 3D do MellowCAD é só de sólidos e ainda parcial.

## Options

### ?

Lista as vistas salvas, por nome: o Enter lista todas, ou digite nomes e curingas (`*`, `?`), separados por vírgulas. Cada uma vem com `M`, de espaço do modelo, e quando nenhuma corresponde ele diz <Message id="noMatchingViews" />.

### Delete

Exclui as vistas que você nomeia: nomes e curingas, separados por vírgulas, em maiúsculas ou minúsculas. Não diz nada, ou <Message id="noMatchingViewNames" /> quando nenhuma corresponde; o Enter não exclui nada.

### Orthographic

Pede o lado para onde olhar, <Keyword id="Top" /> por padrão, então o Enter ali dá a planta: <Keyword id="Top" />, <Keyword id="Bottom" />, <Keyword id="Front" />, <Keyword id="BAck" />, <Keyword id="Left" /> ou <Keyword id="Right" />. Cada uma fica de pé: a Superior mostra o X para a direita e o Y para cima, a Frontal o X para a direita e o Z para cima, e a Inferior, vista de baixo, o X para a esquerda. Digitado no primeiro prompt, cada lado funciona sem a opção.

Cada uma também gira o UCS para ficar de frente para você, a partir dos eixos universais qualquer que fosse o UCS, com a origem em `0,0,0`, como faz a opção ortogonal do <Command id="UCS" />: depois da Frontal, o plano XY dele é a frente, então o que você desenha fica plano na tela, e o UCS se chama `*FRONTAL*`. Depois da Superior, ele tem os eixos universais e se chama `*SUPERIOR*`.

### Restore

Traz de volta uma vista salva pelo nome, em maiúsculas ou minúsculas: de onde ela olhava, o seu giro, o seu centro e a sua altura e largura, ajustadas à janela como ela está agora. Também restaura o UCS salvo com ela e o seu estilo visual, exceto que um estilo 3D deixa a Estrutura de arame 2D como está. Um nome não salvo é recusado e pedido de novo, e um curinga diz <Message id="invalidViewName" />.

### Save

Salva a vista da tela com um nome, com o UCS e o estilo visual, e diz <Message id="viewUcsSaved" />. Um nome já salvo pergunta se deve substituí-lo, e por padrão não substitui. Um nome com curinga, `<`, `>` ou aspas diz <Message id="invalidViewName" /> e pede de novo; o Enter não salva nada.

### sEttings

Listada como no AutoCAD, mas ainda não existe aqui: diz <Message id="invalidOptionKeyword" />.

### Window

Salva uma janela da vista com um nome, sem mostrá-la: dê o nome e depois dois cantos opostos. Uma vista salva assim não guarda UCS, e substitui uma vista com esse nome sem perguntar. O Enter ou uma resposta errada num canto diz <Message id="invalidWindowSpecification" /> e começa a janela de novo.

### SWiso

Isométrico sudoeste: olha de cima a partir do canto da frente e à esquerda, vendo a frente, o lado esquerdo e o topo. O UCS fica como está. É a vista da figura.

### SEiso

Isométrico sudeste: olha de cima a partir do canto da frente e à direita, vendo a frente, o lado direito e o topo. O UCS fica como está.

### NEiso

Isométrico nordeste: olha de cima a partir do canto de trás e à direita, vendo a parte de trás, o lado direito e o topo. O UCS fica como está.

### NWiso

Isométrico noroeste: olha de cima a partir do canto de trás e à esquerda, vendo a parte de trás, o lado esquerdo e o topo. O UCS fica como está.

## Missing

<Keyword id="sEttings" />: o plano de fundo de uma vista, o instantâneo de camada, a categoria, o corte automático, o estilo visual à parte, e se uma vista guarda o UCS (sempre, aqui). O Gerenciador de vista, que o VISTA abre no AutoCAD. Vistas em perspectiva. Sem nada desenhado, uma vista predefinida mantém o zoom, onde o AutoCAD enquadra os limites do desenho. UCSORTHO e UCSBASE como variáveis: uma vista ortogonal sempre alinha o UCS, a partir dos eixos universais. O UCS alinhado na lista do <Keyword command="UCS" id="Previous" /> do <Command id="UCS" />.

## Questions

### Como salvar uma vista no AutoCAD?

Digite <Command id="-VIEW" />, depois <Keyword id="Save" /> e um nome: a vista da tela fica guardada, com o seu UCS. <Command id="-VIEW" />, <Keyword id="Restore" /> e o nome a trazem de volta. <Keyword id="Window" /> salva em vez disso uma janela da vista, escolhida por dois cantos.

### Como fazer vista isométrica no AutoCAD?

Digite <Command id="-VIEW" /> e depois <Keyword id="SWiso" /> para o isométrico sudoeste; <Keyword id="SEiso" />, <Keyword id="NEiso" /> e <Keyword id="NWiso" /> dão os outros três cantos. Ou escolha Isométrico SO nos controles de vista, no canto superior esquerdo, ou clique num canto de cima do ViewCube. O <Command id="VSCURRENT" /> com <Keyword command="VSCURRENT" id="Hidden" /> oculta as arestas de trás.

### Qual é o comando da vista superior no AutoCAD?

<Command id="-VIEW" /> e depois <Keyword id="Top" />, que também põe o UCS nos eixos universais. Já o <Command id="PLAN" /> olha de cima para o UCS atual, e o deixa como está.

### Por que o UCS mudou depois de uma vista frontal?

Uma vista ortogonal gira o UCS para ficar de frente para você, para que o que você desenha fique na tela; uma vista salva traz de volta o UCS com que foi salva. O <Command id="UCS" /> e Enter voltam ao Universal; o <Command id="U" /> desfaz a vista e o UCS dela juntos.

### Onde fica o Gerenciador de vista?

O VISTA executa o <Command id="-VIEW" /> na linha de comando: não há Gerenciador de vista, mas as vistas nomeadas estão lá: <Keyword id="Save" />, <Keyword id="Restore" />, <Keyword id="Window" />, <Keyword id="Delete" /> e <Keyword id="?" /> para listá-las.
