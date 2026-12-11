### Description

Iterates over all active objects in the same combat group as `_Object`. `Throws_Event` for every object and throws `_CompletionEvent` when all characters have been iterated.

### Full Definitions

`call IterateActiveObjectsInSameCombatGroup((GUIDSTRING)_Object, (STRING)_Event, (STRING)_CompletionEvent)`

### Example(s)

```
IF
EnteredCombat(_Object,_Combat)
AND
NOT DB_CombatGroups_CheckedDialog(_Object,_Combat)
AND
GetCombatGroupID(_Object,_GroupID)
AND
_GroupID != ""
AND
NOT DB_CombatGroups_Iterator(_GroupID,_Combat,_,_)
AND
Concatenate("CombatGroupDialogCheck_",_GroupID,_IteratorEvent)
AND
Concatenate("CombatGroupDialogCheckFinished_",_GroupID,_IteratorFinishEvent)
THEN
DB_CombatGroups_Iterator(_GroupID,_Combat,_IteratorEvent,_IteratorFinishEvent);
IterateActiveObjectsInSameCombatGroup(_Object,_IteratorEvent,_IteratorFinishEvent);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IterateActiveObjectsInSameCombatGroup)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IterateActiveObjectsInSameCombatGroup)
- [Source](https://docs.baldursgate3.game/index.php?title=IterateActiveObjectsInSameCombatGroup)
