
### Full Definitions

`query DialogIsAllowingJoinCombat((DIALOGRESOURCE)_Dialog, [out](INTEGER)_IsAllowingJoinCombat)`

### Example(s)

```
IF
EntityEvent(_PotentialMember,_IteratorEvent)
AND
DB_CombatGroups_Iterator(_GroupID,_Combat,_IteratorEvent,_IteratorFinishEvent)
AND
DB_DialogNPCs(_DialogID,_PotentialMember,_)
AND
GetCombatGroupID(_PotentialMember,_GroupID)
AND
DB_DialogName(_DialogName, _DialogID)
AND
DialogIsAllowingJoinCombat(_DialogName, 0)
THEN
PROC_ForceStopDialog(_PotentialMember);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.Shared.__Combat)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogIsAllowingJoinCombat)
