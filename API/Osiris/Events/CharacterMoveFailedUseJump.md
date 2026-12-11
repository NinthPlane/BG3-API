### Description

Throws this event when the `_Character` fails to move to a specific location fails to move to a location that could potentially be reached by jumping.

### Further Information

This event does not guarantee that the location the player clicks onto can be 100% reached by jumping as only simple checks are done to verify that it is a location that probably allows the player to jump to.

### Full Definitions

`event CharacterMoveFailedUseJump((CHARACTER)_Character)`

### Example(s)

```
IF
CharacterMoveFailedUseJump(_Player)
AND
DB_PartyMembers(_Player)
THEN
PROC_ShowUnifiedTutorialForPlayer(_Player, (UNIFIEDTUTORIAL)_Jump);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterMoveFailedUseJump)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterMoveFailedUseJump)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterMoveFailedUseJump)
