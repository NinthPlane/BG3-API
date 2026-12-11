### Description

Thrown when the `_Character` starts an attempt to lockpick an `_Item`.

### Full Definitions

`event StartedLockpicking((CHARACTER)_Character, (ITEM)_Item)`

### Example(s)

```
IF
StartedLockpicking(_Player, (ITEM)_Necromancer_HideoutDoor)
AND
DB_PartyMembers(_Player)
THEN
PROC_SHA_MeetingNecromancer_StartBarricadeDialog((CHARACTER)NULL_00000000-0000-0000-0000-000000000000, _Player);
```

### See Also

- [StoppedLockpicking](StoppedLockpicking.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StartedLockpicking)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=StartedLockpicking)
- [Source](https://docs.baldursgate3.game/index.php?title=StartedLockpicking)
