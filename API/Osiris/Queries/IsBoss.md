### Description

Checks if character `_Target` is a marked as Boss.

Return Values:

- **0** - if `_Target` is not marked as **Boss**.
- **1** - if `_Target` is marked as **Boss**.

### Full Definitions

`query IsBoss((GUIDSTRING)_Target, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_CheckUnlockOneRoundBossKillGoal((CHARACTER)_Player, (CHARACTER)_Boss)
AND
IsTagged(_Player, (TAG)_SOLDIER, 1)
AND
IsBoss(_Boss, 1)
AND
QRY_OnlyOnce("BossKilledInOneRound")
THEN
PROC_GLO_Backgrounds_CompleteGoal(_Player, "Act2BossKilled");
```

### See Also

- [SetIsBoss](../Calls/SetIsBoss.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsBoss)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsBoss)
- [Source](https://docs.baldursgate3.game/index.php?title=IsBoss)
