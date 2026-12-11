### Description

Finds up to `_Amount` items that match tag expression `_Tags` in the inventory of the `_Character` and other characters controlled by the same user, returns the number found as `_AmountRemoved` and deletes those items.

### Full Definitions

`query UserRemoveTaggedItems((CHARACTER)_Character, (STRING)_Tags, (INTEGER)_Amount, [out](INTEGER)_AmountRemoved)`

### Example(s)

```
PROC
PROC_MagicLock_ConsumeKey((CHARACTER)_Char, (ITEM)_Door)
AND
UserRemoveTaggedItems(_Char, "MAGICKEY", 1, _Number)
AND
_Number >= 1
THEN
Open(_Door);
```

### See Also

- [CharacterRemoveTaggedItems](CharacterRemoveTaggedItems.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+UserRemoveTaggedItems)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=UserRemoveTaggedItems)
- [Source](https://docs.baldursgate3.game/index.php?title=UserRemoveTaggedItems)
