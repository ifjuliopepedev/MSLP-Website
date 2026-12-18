# Estrutura do projeto

Dentro do projeto do Mod Creator, tudo do mod fica em `Assets/MSLP Mod Creator`:

- `Assets/`: tudo que não é script (modelos, prefabs, materiais, assets ItemData, cenas...).
  - `Assets/Manifest/modinfo.json`: nome, autor, descrição e versão. `Assets/Manifest/icon.png` é o banner.
- `Custom Scripts/`: todos os scripts C# do mod, em qualquer subpasta.
  - Mantenha exatamente **um** `.asmdef` ali. O nome dele precisa ser único por mod: o exportador usa `Autor.NomeDoMod`.
    Dois mods com o mesmo nome de assembly quebram um ao outro no jogo.

<!-- en:code -->

O ID do mod é sempre `autor.nome` (montado pelo jogo, nunca lido do JSON). Mudar o autor ou o nome transforma em
outro mod. O exportador também escreve `gameApiVersion`, `exportBundle` e `exportCustomScripts`.
