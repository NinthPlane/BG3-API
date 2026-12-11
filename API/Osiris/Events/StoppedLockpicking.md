### Description

Event is thrown when `_Character` and stops lockpicking `_Item`,

### Full Definitions

`event StoppedLockpicking((CHARACTER)_Character, (ITEM)_Item)`

### Example(s)

```
IF
StoppedLockpicking(_Player, _ZhentShipment_Chest)
AND
DB_PartyMembers(_Player)
AND
NOT QRY_PLA_ZhentShipment_SurvivorsBlockChestRD()
AND
IsOpened(_ZhentShipment_Chest, 0)
THEN
PROC_PLA_ZhentShipment_PlayCargoVB(_Player);
```

### See Also

- [StartedLockpicking](StartedLockpicking.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StoppedLockpicking)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=StoppedLockpicking)
- [Source](https://docs.baldursgate3.game/index.php?title=StoppedLockpicking)
