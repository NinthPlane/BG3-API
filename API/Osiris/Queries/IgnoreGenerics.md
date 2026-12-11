### Description

Returns whether an item’s “Ignore Generics” property is set in the editor sidebar.

Parameters:

- `_Item`: the item whose property to check
- `_Bool`: `1` if the checkbox is ticked, `0` if not.

### Further Information

“Generics” is another term that we use(d) for disturbances/crimes.

By itself, that checkbox does not do anything. It only influences behaviour because of what script does based on the result of this query.

### Full Definitions

`query IgnoreGenerics((ITEM)_Item, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_CrimeVandaliseCheckOwner((ITEM)_Item,(CHARACTER)_Player,(CHARACTER)_Summon,(INTEGER)_StoryAction)
AND
IgnoreGenerics(_Item,0)
AND
GetOwner(_Item,_Owner)
AND
_Owner != NULL_00000000-0000-0000-0000-000000000000
AND
IsPartyMember(_Owner,1,0)
THEN
PROC_CrimeVandaliseCheckVandal(_Item,_Owner,_Player,_Summon,"",_StoryAction);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IgnoreGenerics)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IgnoreGenerics)
- [Source](https://docs.baldursgate3.game/index.php?title=IgnoreGenerics)
