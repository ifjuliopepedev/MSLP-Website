# Como o jogo carrega um mod

1. Os mods carregam da Steam Workshop e de `Documents/My Sleeper/Mods` (pastas soltas ou pacotes `.mslp`).
2. Dentro do jogo, para cada mod ativado: primeiro a DLL (depois da verificação de segurança, veja as regras), depois
   os bundles e então uma instância de cada `ModBehaviour`. No menu principal só os bundles são lidos (nenhum código roda).
3. Prefabs do bundle que têm o componente `ModPrefabInfo` com **Instantiate On Start** são criados automaticamente
   quando o mod carrega. Os outros prefabs só carregam quando um código (ou uma loja, ou uma lista de itens) usa eles.
4. Um mod de mapa (que tem um bundle `_scene`) só carrega quando o próprio mapa está sendo jogado: em qualquer outro
   mapa nada dele carrega, nem o código.
5. Um mod quebrado nunca impede os outros. Um `ModBehaviour` que fica lançando exceções é desativado.
6. Mods exportados com um `gameApiVersion` diferente do `GameApiVersion.Current` do jogo aparecem marcados no menu
   Mods. Um mod que chama código do jogo que não existe mais não consegue carregar esse código.

Os materiais dos objetos do mod são trocados pelos shaders do jogo quando eles são criados pelo jogo
(`ModBehaviour.Instantiate`, `ModMonoBehaviour.Instantiate`, prefabs criados automaticamente). Um `Object.Instantiate`
comum pula essa etapa.
