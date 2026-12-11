### Description

Sent when a `_Character` stops disarming a `_Trap` (successfully or otherwise).

### Full Definitions

`event StoppedDisarmingTrap((CHARACTER)_Character, (ITEM)_Item)`

### Example(s)

```
IF
StoppedDisarmingTrap(_Player, _Item)
AND
DB_Crime_UseForbiddenItem(_Player,_CrimeType,_Item)
THEN
NOT DB_Crime_UseForbiddenItem(_Player,_CrimeType,_Item);
CharacterStopCrime(_Player,_CrimeType,_Item);
```

### See Also

- [StartedDisarmingTrap](StartedDisarmingTrap.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StoppedDisarmingTrap)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=StoppedDisarmingTrap)
- [Source](https://docs.baldursgate3.game/index.php?title=StoppedDisarmingTrap)
