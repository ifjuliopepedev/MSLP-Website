# O que um mod pode ser

- **Mod de conteúdo (sem código):** itens, peças, veículos, lojas e mapas feitos no editor da Unity com o
  MSLP Mod Creator. Eles são exportados em um AssetBundle.
- **Mod de script:** C# compilado em uma DLL a partir da pasta `Custom Scripts` do mod. Pode adicionar comportamentos,
  interface, ferramentas e reagir ao que acontece no jogo.
- **Os dois:** scripts da DLL do mod podem ficar nos prefabs do bundle dele.

Um mod pronto é um único arquivo `.mslp`: um zip com `<nome>.bundle`, `<nome>_scene.bundle` (mapas), `<nome>.dll`,
`<nome>.png` e `<nome>.json`. Os jogadores baixam pela Steam Workshop ou colocam em `Documents/My Sleeper/Mods`.
