### Description

Remove all splatters from target Entity’s visuals.

Parameters:

- `_Entity`: The entity you are removing splatters from.

### Further Information

- Splatters are visual additions to entities that happen whenever they get into contact with mud, blood, sweat, etc.
- They are usually added trough statuses and boosts.
- This call will not remove bruises, since those are directly link to HP.

### Full Definitions

`call RemoveSplatters((GUIDSTRING)_Entity)`

### Example(s)

```
PROC
PROC_TakeBath(_Player)
AND
DB_Players(_Player)
THEN
RemoveSplatters(_Player);
```

### See Also

- [GetAppliedSplatterLevel](../Queries/GetAppliedSplatterLevel.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RemoveSplatters)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RemoveSplatters)
- [Source](https://docs.baldursgate3.game/index.php?title=RemoveSplatters)
