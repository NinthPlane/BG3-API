### Description

`_Character` is the character that fired the request. If `_RequestAccepted` is 0, the action attempt is blocked. Otherwise, the action passes and continues.

### Full Definitions

`call LootRequestProcessed((CHARACTER)_Character, (INTEGER)_RequestAccepted)`

### Example(s)

```
PROC
PROC_ProcessLootCorpse((CHARACTER)_Looter, (CHARACTER)_Corpse)
AND
NOT DB_CustomLootCorpseResponse(_Looter, _Corpse, _)
AND
NOT DB_OwnedCorpse(_Corpse, _)
THEN
LootRequestProcessed(_Looter, 1);
```

### See Also

- [CharacterLootedCharacter](../Events/CharacterLootedCharacter.md)
- [SetCharacterLootable](SetCharacterLootable.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+LootRequestProcessed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=LootRequestProcessed)
- [Source](https://docs.baldursgate3.game/index.php?title=LootRequestProcessed)
