### Description

Checks if the `_Item` is marked as **Junk**.

**Return Values:**

- **0** - \_Item is not marked as **Junk**
- **1** - \_Item is marked as **Junk**

### Full Definitions

`query IsJunk((ITEM)_Item, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_CrimeVandaliseCheckOwner((ITEM)_Item,(CHARACTER)_Player,(CHARACTER)_Summon,(INTEGER)_StoryAction)
AND
IgnoreGenerics(_Item,0)
AND
GetOwner(_Item,_Owner)
AND
_Owner == NULL_00000000-0000-0000-0000-000000000000
AND
IsJunk(_Item,0)
THEN
PROC_CrimeVandaliseCheckVandal(_Item,NULL_00000000-0000-0000-0000-000000000000,_Player,_Summon,"NoOwner",_StoryAction);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsJunk)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsJunk)
- [Source](https://docs.baldursgate3.game/index.php?title=IsJunk)
