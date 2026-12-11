### Description

Returns whether given `_Item` is a ladder in `_Bool`.

### Full Definitions

`query IsLadder((ITEM)_Item, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_ProcessUseOfItem((CHARACTER)_Char,(ITEM)_Item,(INTEGER)_RequestID)
AND
NOT DB_CustomUseItemResponse(_Char,_Item,_)
AND
NOT DB_HandledRequest(_Char,_Item,_RequestID)
AND
CanSitOn(_Item,0)
AND
IsLadder(_Item,0)
AND
IsPublicDomain(_Item,0)
AND
IgnoreGenerics(_Item,0)
THEN
DB_HandledRequest(_Char,_Item,_RequestID);
PROC_CrimeTryRegisteringUseForbiddenItem(_Char,_Item,_RequestID,"Item");
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsLadder)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsLadder)
- [Source](https://docs.baldursgate3.game/index.php?title=IsLadder)
