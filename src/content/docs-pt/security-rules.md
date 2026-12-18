# Regras de segurança (o que bloqueia um mod)

Antes de uma DLL de mod carregar, o jogo lê o código dela (sem rodar) e bloqueia o mod inteiro se qualquer coisa
abaixo for usada em algum lugar: tipos, membros, parâmetros, argumentos genéricos, tipos base ou IL. Um mod bloqueado
mostra o motivo no menu Mods. Escreva código que nunca precise disso: nada de arquivos, rede, processos, reflection,
código nativo ou Steam. Código unsafe (ponteiros, stackalloc) também é bloqueado.

Essas regras valem só para os mods que o próprio jogo carrega (Steam Workshop e pacotes `.mslp`). O jogo não bloqueia
outros carregadores de mods: o jogador pode instalar BepInEx, MelonLoader ou mods de outros sites, que rodam fora
dessas verificações por conta e risco dele (o jogo só mostra um aviso quando encontra um). Um mod feito no Mod Creator
apenas não pode usar Harmony, BepInEx nem os outros assemblies listados abaixo.

<!-- en:lists -->
