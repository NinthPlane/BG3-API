### Description

Returns `_CombatGuid` of the combat in which `_Object` is currently participating. Fails, if `_Object` is not in combat.

### Full Definitions

`query CombatGetGuidFor((GUIDSTRING)_Object, [out](GUIDSTRING)_CombatGuid)`

### Example(s)

```
IF
EnteredCombat(_Player, _ID)
AND
DB_Players((CHARACTER)_Player)
AND
CombatGetGuidFor(_BugBearVendor, _ID)
THEN
PROC_BugBearVendor_CombatAD(_ID);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CombatGetGuidFor)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CombatGetGuidFor)
- [Source](https://docs.baldursgate3.game/index.php?title=CombatGetGuidFor)
