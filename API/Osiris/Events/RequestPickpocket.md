### Description

Gets sent when a player tries to pickpocket an NPC or another player (sneak and click on an NPC).

### Further Information

- Do not use this event directly. You can, however, override `QRY_BlockPickpocket((CHARACTER)_Player, (CHARACTER)_NPC)` and let it succeed if you want to block pickpocketing for a particular character. The default pipeline has no other ways to override the default behaviour.
- Script has to call call StartPickpocket in response to this event with `0` or `1` as last parameter to indicate block/allow. This is done automatically by the default pipeline, with the value depending on whether `QRY_BlockPickpocket` succeeded or failed.

### Full Definitions

`event RequestPickpocket((CHARACTER)_Player, (CHARACTER)_NPC)`

### Example(s)

```
// This is how this event is used by the default pipeline for pickpocketing NPCs
IF
RequestPickpocket(_Player, _Npc)
AND
QRY_BlockPickpocket(_Player, _Npc)
THEN
DB_PickpocketingBlocked(1);
PROC_TryStartAD(_AD_CannotPickpocket, _Player);

IF
RequestPickpocket(_Player, _Npc)
AND
DB_PickpocketingBlocked(1)
THEN
StartPickpocket(_Player, _Npc, 0);

IF
RequestPickpocket(_Player, _Npc)
AND
NOT DB_PickpocketingBlocked(1)
AND
IsPartyMember(_Npc, 1, 0)
THEN
PROC_GenTradeItems(_Player, _Npc);
StartPickpocket(_Player, _Npc, 1);

IF
RequestPickpocket(_Player, _Npc)
THEN
NOT DB_PickpocketingBlocked(1);
```

### See Also

- [CharacterPickpocketFailed](CharacterPickpocketFailed.md)
- [CharacterPickpocketSuccess](CharacterPickpocketSuccess.md)
- [StartPickpocket](../Calls/StartPickpocket.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RequestPickpocket)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RequestPickpocket)
- [Source](https://docs.baldursgate3.game/index.php?title=RequestPickpocket)
