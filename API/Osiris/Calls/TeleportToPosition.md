### Description

Teleports the object `_SourceObject` to the coordinates (`_X`, `_Y`, `_Z`). See [TeleportTo](TeleportTo.md) for the explanation of the other parameters, as they work the exact same way.

### Further Information

If `_SourceObject` is a character, and the destination location is not valid on the AI Grid, the game will find a nearby valid location on the AI grid and place the character there.

### Full Definitions

`call TeleportToPosition((GUIDSTRING)_SourceObject, (REAL)_X, (REAL)_Y, (REAL)_Z, (STRING)_Event, (INTEGER)_TeleportLinkedCharacters, (INTEGER)_TeleportPartyFollowers, (INTEGER)_TeleportSummons, (INTEGER)_LeaveCombat, (INTEGER)_SnapToGround)`

`call TeleportToPosition((GUIDSTRING)_SourceObject, (REAL)_X, (REAL)_Y, (REAL)_Z, (STRING)_Event, (INTEGER)_TeleportLinkedCharacters, (INTEGER)_TeleportPartyFollowers, (INTEGER)_LeaveCombat)`

`call TeleportToPosition((GUIDSTRING)_SourceObject, (REAL)_X, (REAL)_Y, (REAL)_Z, (STRING)_Event, (INTEGER)_TeleportLinkedCharacters)`

`call TeleportToPosition((GUIDSTRING)_SourceObject, (REAL)_X, (REAL)_Y, (REAL)_Z)`

### Example(s)

```
IF
ObjectTimerFinished(_Player, "ChasmRetrievalDelay")
AND
IsDead((CHARACTER)_Player, 1)
AND
DB_ChasmRetrievalDelay((CHARACTER)_Player, _ChasmX, _ChasmY, _ChasmZ)
THEN
ApplyStatus(_Player, "DEAD_WILL_O_WISP", -1.0, 1, NULL_00000000-0000-0000-0000-000000000000);
TeleportToPosition(_Player, _ChasmX, _ChasmY, _ChasmZ, "ChasmCorpseTeleported", 0, 0, 1);
```

### See Also

- [Teleported](../Events/Teleported.md)
- [TeleportTo](TeleportTo.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TeleportToPosition)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TeleportToPosition)
- [Source](https://docs.baldursgate3.game/index.php?title=TeleportToPosition)
