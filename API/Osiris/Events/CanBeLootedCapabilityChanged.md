### Description

Event that fires whenever an entity’s property “Lootable” is changed.

Parameters:

- `_LootingTarget` - The entity which had the looting capability changed.
- `_CanBeLooted` - “1” if the target can be looted, “0” if not.

### Further Information

- Trough script, you can use `SetCharacterLootable` call to change the “Lootable” property of a character. That call will trigger this event.
- Note that even though `_LootingTarget` takes a GUIDSTRING type argument, the “Lootable” property exists only for CHARACTER type entities.

### Full Definitions

`event CanBeLootedCapabilityChanged((GUIDSTRING)_LootingTarget, (INTEGER)_CanBeLooted)`

### Example(s)

```
IF
CanBeLootedCapabilityChanged(_Character, 0)
AND
DB_OwnedCorpse((CHARACTER)_Character, _Character)
THEN
PROC_ClearCorpseOwner(_Character);
```

### See Also

- [CharacterLootedCharacter](CharacterLootedCharacter.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CanBeLootedCapabilityChanged)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CanBeLootedCapabilityChanged)
- [Source](https://docs.baldursgate3.game/index.php?title=CanBeLootedCapabilityChanged)
