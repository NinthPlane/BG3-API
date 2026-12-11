### Description

Removes all *dynamic* custom relations defined from `_Faction1` towards `_Faction2`:

- Temporary hostile relations
- Permanent relations defined from script

This means the relation from `_Faction1` to `_Faction2` will fall back to the relation defined in the faction editor, and in the absence of those, for their parent faction (and neutral otherwise).

### Further Information

- This call resets the relations only in one way.
- You can define new relations via [SetRelation](SetRelation.md) and [SetRelationTemporaryHostile](SetRelationTemporaryHostile.md) afterwards.

### Full Definitions

`call ResetRelation((FACTION)_Faction1, (FACTION)_Faction2)`

### Example(s)

```
PROC
PROC_Hagmasks_ClearNeutral((CHARACTER)_Character)
AND
DB_Hagmasks_Neutral(_Character, _Faction)
THEN
ResetRelation((FACTION)_MaskedVictims, _Faction);
ResetRelation(_Faction, (FACTION)_MaskedVictims);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ResetRelation)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ResetRelation)
- [Source](https://docs.baldursgate3.game/index.php?title=ResetRelation)
