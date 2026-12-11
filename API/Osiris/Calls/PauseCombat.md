### Description

Pauses an existing combat so combat turns will not progress.

### Further Information

If combat is paused through script, script is also responsible for resuming the combat.

It’s important to keep track of, contain, and closely manage paused combat, as this can easily lead to progression blockers or performance issues.

### Full Definitions

`call PauseCombat((GUIDSTRING)_CombatGuid)`

### Example(s)

```
IF
EntityEvent(_Char, "EXA_Example_ScriptedEvent")
AND
DB_Is_InCombat(_Char, _CombatGUID)
THEN
PauseCombat(_CombatGUID);
```

### See Also

- [ResumeCombat](ResumeCombat.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+PauseCombat)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=PauseCombat)
- [Source](https://docs.baldursgate3.game/index.php?title=PauseCombat)
