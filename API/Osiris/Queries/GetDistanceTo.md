### Description

Calculates the distance between `_Object1` and `_Object2`.

### Full Definitions

`query GetDistanceTo((GUIDSTRING)_Object1, (GUIDSTRING)_Object2, [out](REAL)_Dist)`

### Example(s)

```
IF
EnteredTrigger(_Player, _BloodBank_AstarionReactionTrigger)
AND
IsInPartyWith(_Player_Astarion, _Player, 1)
AND
GetDistanceTo(_Player_Astarion, _Player, _Dist)
AND
_Dist < 8.0
AND
QRY_OnlyOnce("BloodBankApproached")
THEN
PROC_TryStartAD((DIALOGRESOURCE)_ApproachedBloodBankInventoryList_PAD, _Player_Astarion);
PROC_TriggerUnregisterForPlayers(_BloodBank_AstarionReactionTrigger);
```

### See Also

- [GetDistanceToPosition](GetDistanceToPosition.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetDistanceTo)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetDistanceTo)
- [Source](https://docs.baldursgate3.game/index.php?title=GetDistanceTo)
