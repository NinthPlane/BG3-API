### Description

Returns the current faction of `_Target`, which must be a character or item.

The current faction is

- the faction as overridden by a stats boost, or if none
- the base faction

Return Values:

- **Success/Failure**: Default return value.
- `_Faction`: the base faction of `_Target`.

### Full Definitions

`query GetFaction((GUIDSTRING)_Target, [out](FACTION)_Faction)`

### Example(s)

```
PROC
PROC_State_Changed(_ShadowHeart, "Recruitment", "DEN")
AND
GetFaction(_ShadowHeart, _Faction)
THEN
PROC_SetRelationMutual(_Faction, (FACTION)_Nautiloid_DiningIntDev, 50);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetFaction)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetFaction)
- [Source](https://docs.baldursgate3.game/index.php?title=GetFaction)
