# Escrevendo código de mod

- C# para Unity 6 (C# 9). A maioria dos tipos do jogo está no namespace global; alguns usam um namespace ou ficam
  dentro de outro tipo (`AudioUtilities.PlayAudio`, `MSLPAudios.Vehicles`...). Use os nomes exatamente como a
  referência mostra.
- Use só o que a referência lista. Os métodos estão vazios na referência: leia os comentários e tooltips para saber o
  que cada membro faz. Na dúvida, prefira os métodos públicos de um sistema a mexer nos campos dele.
- Os sistemas do jogo são singletons: `SkyController.Instance`, `ItemsManager.Instance`, `SaveGameManager.Instance`...
  A lista está em "Singletons". Qualquer um pode ser `null` (menu principal, carregando, um mapa sem aquele sistema):
  sempre verifique antes de usar.
- Espere o jogo terminar de carregar antes de mexer no mundo: `SaveGameManager.Instance.GameLoaded`, ou
  `yield return SaveGameManager.Instance.WaitForGameLoaded();` em uma coroutine.
- Coloque código arriscado em `try/catch` e registre com `LogError`: uma exceção a cada frame desativa um
  `ModBehaviour`.
- Evite trabalho pesado a cada frame (`FindObjectsByType`, `GetComponent` em loops, alocações): guarde as referências,
  ou use `InvokeRepeating` / coroutines para verificações que podem rodar poucas vezes por segundo.
