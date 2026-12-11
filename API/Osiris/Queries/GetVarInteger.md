### Description

Returns the `_VarValue` of the variable `_VarName` of `_Source`, if it is an integer.

### Full Definitions

`query GetVarInteger((GUIDSTRING)_Source, (STRING)_VarName, [out](INTEGER)_VarValue)`

### Example(s)

```
IF
DualEntityEvent(_Player, _FarmableItem, "GEN_FarmWithNature_CheckPlayer")
AND
NOT DB_NatureSkillCheck((CHARACTER)_Player, (ITEM)_FarmableItem, _)
AND
NOT DB_NatureSkillCheck_AwaitingResult(_Player, _FarmableItem)
AND
GetVarInteger(_FarmableItem, "DC", _DC)
AND
QRY_TemporaryDCsubstitute(_DC)
AND
DB_QRYRTN_TemporaryDCsubstitute(_DCsub)
THEN
DB_NatureSkillCheck_AwaitingResult(_Player, _FarmableItem);
PROC_TrySkillCheck((CHARACTER)_Player, _FarmableItem, "Nature", _DCsub, "GLO_FarmableItemCheck");
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetVarInteger)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetVarInteger)
- [Source](https://docs.baldursgate3.game/index.php?title=GetVarInteger)
