### Description

Returns the `_VarValue` of the variable `_VarName` of `_Source`, if it is a String.

### Full Definitions

`query GetVarString((GUIDSTRING)_Source, (STRING)_VarName, [out](STRING)_VarValue)`

### Example(s)

```
PROC
PROC_RollResult("GLO_FarmableItemCheck", _Player, (ITEM)_FarmableItem, 1)
AND
GetVarString(_FarmableItem, "RewardId", _RewardId)
THEN
DB_NatureSkillCheck(_Player, _FarmableItem, 1);
PROC_UND_FarmMushroom(_Player, _FarmableItem, _RewardId);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetVarString)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetVarString)
- [Source](https://docs.baldursgate3.game/index.php?title=GetVarString)
