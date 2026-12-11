### Description

Makes `_Target` leave the combat it's currently involved it. Should not be called if `_Target` is currently not in combat.

### Further Information

Unless you first teleported **`_Target`** away to a safe location, it's quite likely that it will rejoin the same combat during the next frame. If you wish to prevent it from rejoining any further combat, call [SetCanJoinCombat](SetCanJoinCombat.md) instead (but be careful to restore it again later in case this is done for a player).

### Full Definitions

`call LeaveCombat((GUIDSTRING)_Target)`

### Example(s)

```
PROC
PROC_AmbushersDropCombat((STRING)_Ambush)
AND
DB_CultistAmbushCombatants(_Ambusher, _Ambush)
AND
IsInCombat(_Ambusher,1)
THEN
LeaveCombat(_Ambusher);
```

### See Also

- [SetCanJoinCombat](SetCanJoinCombat.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+LeaveCombat)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=LeaveCombat)
- [Source](https://docs.baldursgate3.game/index.php?title=LeaveCombat)
