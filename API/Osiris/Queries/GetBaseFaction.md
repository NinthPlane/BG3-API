### Description

Returns the base faction of `_Target`, which must be a character or item.

The base faction is

- the faction as set by the **Osiris** `SetFaction` or **Anubis** `SetFaction` call, or if that never happened
- the faction assigned in the editor

**Return Values:**

- **Success/Failure**: Default return value.
- `_Faction`: the base faction of `_Target`.

### Full Definitions

`query GetBaseFaction((GUIDSTRING)_Target, [out](FACTION)_Faction)`

### Example(s)

```
PROC
PROC_GlobalFlagReactionAfterDialog((FLAG)_KarlachRecruitment_Event_KarlachHostile)
AND
GetBaseFaction(_Player_Karlach, _Faction)
THEN
PROC_SetRelationToPlayers(_Faction, 0);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetBaseFaction)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetBaseFaction)
- [Source](https://docs.baldursgate3.game/index.php?title=GetBaseFaction)
