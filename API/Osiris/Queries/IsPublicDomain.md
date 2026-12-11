### Description

Check if `_Item` ownership is public domain or not.

- `_Bool`: 0 for false, 1 for true.

### Further Information

A public domain item is one that can be picked up without triggering a crime (yellow outline).

### Full Definitions

`query IsPublicDomain((ITEM)_Item, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_BlockUseOfItem((CHARACTER)_Char,(ITEM)_Item,(INTEGER)_RequestID)
AND
GetCanPickUp(_Item,1)
AND
IsPublicDomain(_Item,0)
THEN
PROC_CRIME_BuyFromTrader_Check(_Char,_Item,_RequestID);
```

### See Also

- [SetOwner](../Calls/SetOwner.md)
- [GetOwner](GetOwner.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsPublicDomain)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsPublicDomain)
- [Source](https://docs.baldursgate3.game/index.php?title=IsPublicDomain)
