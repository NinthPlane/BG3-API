### Description

Dynamically changes the value of the **lootable** flag for `_Character` set using the side bar in the editor. A `_Value` of “1” sets it to true while a `_Value` of “0” sets it to false.

### Further Information

Being lootable also depends on being in a valid state, see [OpenCharacterLootUI](../Queries/OpenCharacterLootUI.md) for the details.

### Full Definitions

`call SetCharacterLootable((CHARACTER)_Character, (INTEGER)_Value)`

### Example(s)

```
IF
AddedTo(_CazadorsPalace_Bedrooms_DeadPerson, (CHARACTER)_InventoryHolder, _)
AND
DB_Players(_InventoryHolder)
THEN
PROC_SetCorpseOwner((CHARACTER)_CazadorsPalace_Bedrooms_DeadPerson, _InventoryHolder);
SetCharacterLootOwned(_CazadorsPalace_Bedrooms_DeadPerson, 0);
```

### See Also

- [CanBeLootedCapabilityChanged](../Events/CanBeLootedCapabilityChanged.md)
- [CharacterLootedCharacter](../Events/CharacterLootedCharacter.md)
- [OpenCharacterLootUI](../Queries/OpenCharacterLootUI.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetCharacterLootable)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetCharacterLootable)
- [Source](https://docs.baldursgate3.game/index.php?title=SetCharacterLootable)
