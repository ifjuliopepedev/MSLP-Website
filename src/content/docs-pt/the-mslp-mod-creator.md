# O MSLP Mod Creator

É o projeto da Unity que o modder baixa. `Assets/MSLP Mod Creator/API/Game Base` guarda a API do jogo: todo tipo que
um mod pode usar, com os nomes, campos, atributos e assinaturas reais, mas com os métodos vazios. O código do mod
compila com ela e, dentro do jogo, as mesmas chamadas chegam no código de verdade. **Se um tipo ou membro não está
nesta referência, ele não existe para mods: nunca invente um.**

O Mod Creator também tem ferramentas de editor (menu **My Sleeper**): Getting Started, Item Creator, Vehicle Creator e
Validator, Map Creator, ferramentas de estradas e postes, ferramentas de lojas e **My Sleeper > Mod Creator**, que
exporta o `.mslp` e publica na Steam Workshop.
