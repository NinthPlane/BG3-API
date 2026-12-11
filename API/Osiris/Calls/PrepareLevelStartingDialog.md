
### Full Definitions

`call PrepareLevelStartingDialog((INTEGER)_StartingDialog)`

### Example(s)

```
PROC
PROC_IRN_TeleportPlayersOut()
AND
DB_Players(_Player)
AND
NOT DB_IRN_PlayerDead(_Player)
AND
QRY_OnlyOnce("IRN_TeleportOut")
THEN
PrepareLevelStartingDialog(1);
PROC_TeleportPartiesTo((TRIGGER)S_LOW_IronThrone_SubmersibleInteriorReturnPos_6fc62c85-7c7f-4651-ba4c-1105ce2c86d3, "IRN_ReturnFromIronThrone");
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act3i_IRN_IronThrone)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+PrepareLevelStartingDialog)
