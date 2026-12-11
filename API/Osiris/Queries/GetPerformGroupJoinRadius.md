### Description

Returns the real value for characters to be able to join the performance crowd of a bard music performance.

### Further Information

`_PerformGroupJoinRadius`expresses the range in real.

### Full Definitions

`query GetPerformGroupJoinRadius([out](REAL)_PerformGroupJoinRadius)`

### Example(s)

```
IF
StatusApplied((CHARACTER)_Character, "PERFORM_POSITIVE_THEPOWER", _, _)
AND
DB_SCE_TieflingFollowUp_DoingPerformance((CHARACTER)_DEN_Bard)
AND
_Character != _DEN_Bard
AND
GetPerformGroupJoinRadius(_Radius)
AND
QRY_IsInRange(_Character,_DEN_Bard,_Radius)
THEN
DB_SCE_TieflingFollowUp_DoingPerformance((CHARACTER)_Character);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetPerformGroupJoinRadius)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetPerformGroupJoinRadius)
- [Source](https://docs.baldursgate3.game/index.php?title=GetPerformGroupJoinRadius)
