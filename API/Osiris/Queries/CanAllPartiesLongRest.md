### Description

Checks whether all parties can long rest. Returns this value as a bool in `_LongRestIsAllowed`.

### Further Information

Return Values:

- `_LongRestIsAllowed`
  - **1:** Long rest is allowed.
  - **0:** Long rest is not allowed.

### Full Definitions

`query CanAllPartiesLongRest([out](INTEGER)_LongRestIsAllowed)`

### Example(s)

```
QRY
QRY_Camp_WouldPassLongRestCapabilities((CHARACTER)_TriggeringPlayer)
AND
CanAllPartiesLongRest(1)
THEN
DB_Camp_GoingToSleep(1);
DB_Camp_LongRestRequestedBy(_TriggeringPlayer);
PROC_Camp_TryLeaveNightMode_CampNightCheck(_TriggeringPlayer);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CanAllPartiesLongRest)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CanAllPartiesLongRest)
- [Source](https://docs.baldursgate3.game/index.php?title=CanAllPartiesLongRest)
