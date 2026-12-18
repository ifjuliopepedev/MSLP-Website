# Exemplos

Mods completos que seguem as regras acima. Copie os padrões: verificar null em todo sistema, esperar o jogo carregar,
uma chamada de dinheiro por pagamento, chaves de save com o prefixo do mod, referências guardadas e trabalho espalhado
no tempo em vez de a cada frame. Troque `YourName` pelo autor do mod. Os comentários do código ficam em inglês.

O `.asmdef` em `Custom Scripts` já referencia a API do jogo, TextMeshPro, Unity UI e o Input System.

## 1. Pagamento do turno da noite (ModBehaviour, eventos do jogo)

Paga o jogador desta máquina a cada hora da noite no jogo. Sem prefab e sem objeto na cena: o jogo cria a classe quando
o mod carrega.

<!-- en:code -->

## 2. HUD de status (ModBehaviour, interface feita por código, idiomas)

Um painel no canto com a hora, o dinheiro e a energia. A interface é feita por código, usa as fontes do jogo para o
idioma atual (russo, chinês, japonês e coreano inclusos) e atualiza duas vezes por segundo em vez de a cada frame.

<!-- en:code -->

## 3. Máquina de refrigerante (ModMonoBehaviour em um prefab, interação, itens, dinheiro, save)

Uma máquina colocada no mapa que vende um item. Script e montagem andam juntos:

1. Faça um prefab com o modelo da máquina, um collider e um filho vazio `SpawnPoint` na frente dela.
2. Adicione `ModPrefabInfo` com **Instantiate On Start** ligado: o jogo cria ela quando o mod carrega, na posição e
   rotação do prefab, então coloque onde ela deve ficar no mapa.
3. Adicione `InteractableEvent` (ele passa o objeto para a layer Interactable quando o jogo começa). Na primeira
   interação coloque **Hint** como "Buy a soda", **Input** como Interact, **Mode** como Click e **Cooldown** como 1, e
   adicione `VendingMachine.Buy` em **On Interact**.
4. Adicione `VendingMachine` e preencha os campos.

<!-- en:code -->

## 4. Ponto de retorno (ModBehaviour, teclado, jogador)

F8 marca o lugar onde o jogador está, F9 volta para ele. Ignorado com o jogo pausado ou dirigindo.

<!-- en:code -->
