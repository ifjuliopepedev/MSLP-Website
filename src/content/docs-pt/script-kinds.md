# Tipos de script

| Tipo | O que é | Use para |
|---|---|---|
| `ModBehaviour` | Classe C# comum, **não** é um componente. O jogo cria uma instância de cada subclasse de `ModBehaviour` da DLL do mod quando o mod carrega dentro do jogo. | Lógica global: ajustes, criar coisas, reagir a eventos do jogo, interface feita por código. |
| `ModMonoBehaviour` | `MonoBehaviour` com o `Bundle` e o `ModInfo` do seu mod. Funciona em objetos criados a qualquer momento (itens de loja, veículos, prefabs). | Componentes nos prefabs do mod que precisam dos assets do mod. |
| `MonoBehaviour` | Componente normal da Unity. | Componentes que não precisam de nada do mod. |

Ciclo de vida do `ModBehaviour` (sobrescreva o que precisar): `OnStart()` uma vez depois que o mod carrega,
`OnUpdate()`, `OnLateUpdate()`, `OnFixedUpdate()`. Ajudantes: `Bundle`, `ModInfo`, `LoadAsset<T>(nome)`,
`TryGetAsset<T>`, `Instantiate(nome do prefab ou prefab, posição, rotação)`, `StartCoroutine`, `StopCoroutine`,
`StopAllCoroutines`, `Invoke(ação, atraso)`, `InvokeRepeating(ação, atraso, intervalo)`, `Log`, `LogWarning`,
`LogError` (com o nome do mod na frente). Um `ModBehaviour` não pode ser adicionado a um GameObject: use
`ModMonoBehaviour` para isso.

Crie scripts na janela Project: **Assets > My Sleeper > Create > Scripts > ModBehaviour (runs on its own)** ou
**ModMonoBehaviour (on a GameObject)**.
