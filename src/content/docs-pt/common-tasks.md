# Tarefas comuns

**O jogador desta máquina:** `MSLPPlayer.Local` (pode ser `null` antes do jogador aparecer). Os módulos de cada
jogador ficam nele: `Wallet` (dinheiro), `Needs`, `Stats`. No co-op existe um `MSLPPlayer` por jogador
(`PlayerManager.Instance.Players`); nunca suponha que existe só um.

**Dinheiro:** `MSLPPlayer.Local.Wallet`: `Money`, `CanAfford(valor)`, `AddMoney(valor)`, `RemoveMoney(valor)`,
`TrySpend(valor)` (só tira se tiver o suficiente). Cada chamada vira uma linha no extrato e uma notificação no
celular: some um total em vez de vários valores pequenos.

**Tempo e clima:** `SkyController.Instance`: `hour`, `minutes`, `day` (0 = domingo ... 6 = sábado), `weeksCount`,
`isNight`, `dayProgress24`, `currentRain01`, `IsRainning()`, o evento estático `HourChanged` e as listas
`OnMinutePassed`, `OnHourPassed`, `OnDayPassed`, `OnWeekPassed`. Monte marcações de tempo pelo calendário
(semanas/dia/hora/minutos ou `AbsoluteMinutes`), não pelo `totalGameTime`. No co-op o host controla o tempo e o clima.

**Itens:** `ItemsManager.Instance`: `GetItemData(uniqueName)`, `SpawnItem(itemData, posição, rotação)`,
`DespawnItem(item)`, `FindItemByUID(uid)`. Um item é um asset `ItemData` (o que ele é) mais um `ItemBehaviour` no
prefab (o objeto no mundo). Peças de carro adicionam `MountablePart`, `MountSlot` e `PartBolt`.

**Salvar dados do mod:** todo `MonoBehaviour` da cena que implementa `ISaveable` (`Save()` / `Load()`) é chamado
quando o jogo salva e quando carrega, então ele precisa já existir nessa hora (um prefab criado automaticamente, por
exemplo). Dentro deles use `MSLPSave.Save<T>(chave, valor)`, `MSLPSave.Load<T>(chave, valorPadrão)` e
`MSLPSave.KeyExists(chave)`. Comece toda chave com o ID do seu mod (por exemplo `MOD.autor.nome.Campo`) e nunca
escreva nas chaves do jogo (`PLAYER.`, `WORLD.`, `VEHICLE.`, `ITEM.`...).

**Idiomas:** `LocalizationManager.Instance.CurrentLanguage` é o idioma em uso, de 0 a 26:

| # | Idioma | # | Idioma | # | Idioma |
|---|---|---|---|---|---|
| 0 | Inglês | 9 | Coreano | 18 | Húngaro |
| 1 | Português (Brasil) | 10 | Alemão | 19 | Romeno |
| 2 | Espanhol | 11 | Polonês | 20 | Dinamarquês |
| 3 | Italiano | 12 | Turco | 21 | Norueguês |
| 4 | Francês | 13 | Ucraniano | 22 | Indonésio |
| 5 | Russo | 14 | Sueco | 23 | Vietnamita |
| 6 | Chinês (Tradicional) | 15 | Finlandês | 24 | Grego |
| 7 | Chinês (Simplificado) | 16 | Holandês | 25 | Búlgaro |
| 8 | Japonês | 17 | Tcheco | 26 | Tailandês |

O evento estático `LocalizationManager.OnLanguageChanged` dispara quando ele muda. Um mod não precisa de todos:
guarde os textos em um array pelo número do idioma e use o inglês (0) nos que faltarem. Para texto TextMeshPro feito
por código use `ModUI.TextFont(idioma)` / `ModUI.TitleFont(idioma)` e `ModUI.FontScale(idioma)`, assim letras
cirílicas, gregas, tailandesas, chinesas, japonesas e coreanas aparecem certas (`ModUI.IsCyrillic(idioma)` e
`ModUI.IsCjk(idioma)` identificam esses casos).

**Apps de celular:** faça um prefab de UI do tamanho da tela do celular com um script que herda `PhoneApp` na raiz
(ícone, `names` por idioma, `order`, preço opcional na App Store) e registre uma vez com
`PhoneController.RegisterApp(prefab)`: a partir daí ele aparece na tela inicial. Sobrescreva `OnOpen()`, `OnClose()`,
`OnBack()`, `OnNavigate(direction)` e `OnConfirm()` conforme precisar. Todo `PhoneButton` dentro dele já funciona com
as setas sozinho.

**Assets do mod em tempo de execução:** em um `ModBehaviour`, `LoadAsset<T>("nome")` ou `Instantiate("NomeDoPrefab",
posição, rotação)`; em um `ModMonoBehaviour`, `Bundle.LoadAsset<T>("nome")`. Os nomes dos assets são os nomes dos
arquivos dentro da pasta `Assets` do mod.
