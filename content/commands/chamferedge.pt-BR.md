---
title: "Comando CHAMFEREDGE (CHANFRARARESTA) no AutoCAD 3D"
metaTitle: "Chanfro de arestas 3D no AutoCAD: CHAMFEREDGE"
description: "Como o CHAMFEREDGE do AutoCAD em português, CHANFRARARESTA, faz o chanfro de arestas de sólidos 3D: as arestas de uma face, Loop e Distância. Teste grátis."
figure: "Uma caixa vista do sudeste: o CHANFRARARESTA com as duas distâncias 6 chanfra as duas arestas de cima no seu canto da frente, que se encontram numa linha."
sourceHash: "9663e7fa4d2d"
---

O CHAMFEREDGE, CHANFRARARESTA no AutoCAD em português, faz o chanfro das arestas de um sólido 3D. Ele diz as duas distâncias atuais e depois pede uma aresta e, depois da primeira, outras da mesma face, até o Enter: um clique pega a aresta sob o cursor, e um ponto digitado, a aresta desenhada por ele. Uma aresta que não tem nenhuma face em comum com as primeiras diz <Message id="edgesOneFace" />, e uma de outro sólido, <Message id="chamferMultipleBodies" />. À medida que as arestas são selecionadas, o sólido é desenhado como vai ficar. O Enter então pede que você pressione Enter de novo para aceitar, ou que mude as distâncias deste chanfro; esse Enter o faz.

A primeira distância corre ao longo da face que as arestas compartilham; para uma aresta sozinha, ao longo da face que o AutoCAD toma: a da frente, para a aresta de cima da frente de uma caixa, a de cima, para a borda de um cilindro, e, onde uma união, uma subtração ou um fatiamento fez a aresta, a do sólido que foi combinado ou cortado primeiro. Ao lado de uma face curva, cada distância é medida em linha reta a partir da aresta. Uma aresta reta entre duas faces planas, ou ao longo de uma curva, vira uma faixa plana; a aresta redonda de um furo, de uma borda, do pescoço de uma bola ou do ombro de um eixo, uma faixa de cone; qualquer outra aresta, como onde uma saliência encontra um cilindro ou uma barra inclinada se apoia numa caixa, uma faixa de linhas retas entre as faces. Chanfros que se encontram num canto são unidos numa linha, e a terceira aresta de um canto, chanfrada numa execução posterior, é recortada pelos outros dois chanfros, os três se encontrando num ponto. As distâncias são oferecidas de novo na próxima vez. O sólido mantém a camada e as propriedades, mas perde o que o fez: uma caixa deixa de ser uma caixa. O comando inteiro é um passo de desfazer. O 3D do MellowCAD é só de sólidos e ainda parcial.

## Options

### Loop

Pega todas as arestas em volta de uma face: selecione uma aresta e depois escolha <Keyword id="Accept" /> para o loop mostrado, ou <Keyword id="Next" /> para o loop da outra face a que a aresta pertence. <Keyword id="Edge" /> volta às arestas uma a uma.

### Distance

Pede a primeira distância e depois a segunda, cada uma digitada ou como a distância entre dois pontos; 0 ou menos diz <Message id="distanceTooSmall" />. <Keyword id="Expression" /> aceita uma delas como fórmula. No prompt de aceitar, pede a distância da superfície de base e a da outra superfície, só para este chanfro.

## Missing

Um chanfro que, ao lado de uma face curva, termina onde dois chanfros ou concordâncias anteriores se encontram, ou o terceiro chanfro de um canto tão largo que encontra os outros dois além da linha entre eles: aqui ele falha com um erro de modelagem. Uma aresta sozinha feita por uma extrusão, uma revolução ou uma concordância anterior, com duas distâncias diferentes, pode levar a primeira pela outra face, e não pela que o AutoCAD toma. As duas alças de seta que o AutoCAD mostra no prompt de aceitar, uma por distância. O <Command id="CHAMFER" /> selecionando a aresta de um sólido, o que o AutoCAD também permite. O chanfro desenhado como malha enquanto você seleciona, e as superfícies.

## Questions

### Como fazer chanfro numa aresta no AutoCAD 3D?

Execute o CHANFRARARESTA, escolha <Keyword id="Distance" /> e dê as duas distâncias, selecione as arestas de uma face e pressione Enter duas vezes: uma para terminar a seleção, outra para aceitar. Os `6` e `6` da figura chanfram duas arestas de cima de uma caixa.

### Por que o CHANFRARARESTA diz que as arestas precisam pertencer a uma face?

As arestas de um chanfro compartilham uma face: a primeira distância corre ao longo dela. Chanfre as arestas de outra face numa segunda execução.

### Por que o CHAMFER não funciona num sólido 3D?

O <Command id="CHAMFER" /> do AutoCAD também chanfra a aresta de um sólido, mas o do MellowCAD ainda não: use o CHANFRARARESTA, e o <Command id="FILLETEDGE" /> para arredondar uma aresta.

### Como chanfrar a aresta de um furo?

Selecione a aresta redonda onde ele encontra a face plana: o chanfro é uma faixa de cone em volta do furo.
