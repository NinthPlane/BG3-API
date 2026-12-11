### Description

Deleted up to `_Amount` items from the inventory of the `_Character` that match the tag expression `_Tags`, and returns how many of them have been deleted as `_AmountRemoved`.

### Full Definitions

`query CharacterRemoveTaggedItems((CHARACTER)_Character, (STRING)_Tags, (INTEGER)_Amount, [out](INTEGER)_AmountRemoved)`

### Example(s)

```
PROC
PROC_MagicLock_ConsumeKey((CHARACTER)_Char, (ITEM)_Door)
AND
CharacterRemoveTaggedItems(_Char, "MAGICKEY", 1, _Number)
AND
_Number >= 1
THEN
Open(_Door);
```

### See Also

- [UserRemoveTaggedItems](UserRemoveTaggedItems.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterRemoveTaggedItems)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterRemoveTaggedItems)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterRemoveTaggedItems)
