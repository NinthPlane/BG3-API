### Description

Changes the owner of `_Item`. If the item is added to a character's inventory, its owner is set to that character.

### Further Information

If a character dies and they are the owner of an item, the owner of that item is cleared.

The owner is not to be confused with the original owner, who is considered to be the 'rightful' owner of that item. If the owner does not match the original owner, the item is considered stolen.

### Full Definitions

`call SetOwner((ITEM)_Item, (CHARACTER)_NewOwner)`

### Example(s)

```
PROC
PROC_HAG_Hagspawn_ResurrectJake()
THEN
SetOwner(_HusbandGrave, _SurrogateMother);
```

### See Also

- [GetOwner](../Queries/GetOwner.md)
- [GetOriginalOwner](../Queries/GetOriginalOwner.md)
- [SetOriginalOwner](SetOriginalOwner.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetOwner)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetOwner)
- [Source](https://docs.baldursgate3.game/index.php?title=SetOwner)
