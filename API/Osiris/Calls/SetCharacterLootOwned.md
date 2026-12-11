### Description

If `_Bool` is 1, then if `_Character` is dead or when it dies, its items keep a red outline, and its corpse also gets a red outline. Additionally, the cursor shows that picking up/looting them is forbidden. If `_Bool` is 0, they will have a white outline and no "forbidden" cursors.

### Further Information

- If not called, the default for a corpse is that its items and corpse are not owned.
- This call in itself does not affect whether or not picking up the items/looting the character is a crime. For that, use DB\_OwnedCorpse (which also uses this API to communicate the state).
- The result of GetOwner is not affected either by this call, and as a result neither are whether [CharacterStoleItem](../Events/CharacterStoleItem.md) and [RequestCanLoot](../Events/RequestCanLoot.md) events are fired.

### Full Definitions

`call SetCharacterLootOwned((CHARACTER)_Character, (INTEGER)_Bool)`

### Example(s)

```
IF
AddedTo(_DeadPerson, (CHARACTER)_InventoryHolder, _)
AND
DB_Players(_InventoryHolder)
THEN
PROC_SetCorpseOwner((CHARACTER)_DeadPerson, _InventoryHolder);
SetCharacterLootOwned(_DeadPerson, 0);
```

### See Also

- [CanBeLootedCapabilityChanged](../Events/CanBeLootedCapabilityChanged.md)
- [CharacterLootedCharacter](../Events/CharacterLootedCharacter.md)
- [OpenCharacterLootUI](../Queries/OpenCharacterLootUI.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetCharacterLootOwned)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetCharacterLootOwned)
- [Source](https://docs.baldursgate3.game/index.php?title=SetCharacterLootOwned)
