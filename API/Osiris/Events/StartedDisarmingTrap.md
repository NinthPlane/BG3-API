### Description

Sent when a `_Character` starts disarming a `_Trap`.

### Full Definitions

`event StartedDisarmingTrap((CHARACTER)_Character, (ITEM)_Item)`

### Example(s)

```
IF
StartedDisarmingTrap((CHARACTER)_Character, (ITEM)_Item)
THEN
PROC_TryStartAD((DIALOGRESOURCE)_AD_Disarming, _Character);
```

### See Also

- [StoppedDisarmingTrap](StoppedDisarmingTrap.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StartedDisarmingTrap)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=StartedDisarmingTrap)
- [Source](https://docs.baldursgate3.game/index.php?title=StartedDisarmingTrap)
