### Description

Sent when, in response to a [RequestPickpocket](RequestPickpocket.md) event, [StartPickpocket](../Calls/StartPickpocket.md) was called with `0` as `_Success` parameter.

### Further Information

- See [RequestPickpocket](RequestPickpocket.md).
- The default pipeline will register a `PickPocketFailed` crime when this event arrives, unless `QRY_BlockPickpocket((CHARACTER)_Player, (CHARACTER)_NPC)` succeeds (you don’t want a crime reaction if the pickpocketing was blocked altogether).

### Full Definitions

`event CharacterPickpocketFailed((CHARACTER)_Player, (CHARACTER)_NPC)`

### Example(s)

```
// This is how this event is used by the default pipeline for pickpocketing NPCs
IF
CharacterPickpocketFailed(_Player,_Npc)
AND
QRY_BlockPickpocket(_Player, _Npc)
THEN
DB_PickpocketingBlocked(1);
//--- Check if player already stole items on that NPC
//--- Pass the item as evidence if it's the case.
```

```
IF
CharacterPickpocketFailed(_Player,_Npc)
AND
NOT DB_PickpocketingBlocked(1)
AND
IsPartyMember(_Npc, 1, 0)
THEN
PROC_CrimePickpocketFailedFlow(_Player,_Npc);
```

### See Also

- [CharacterPickpocketSuccess](CharacterPickpocketSuccess.md)
- [RequestPickpocket](RequestPickpocket.md)
- [StartPickpocket](../Calls/StartPickpocket.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterPickpocketFailed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterPickpocketFailed)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterPickpocketFailed)
