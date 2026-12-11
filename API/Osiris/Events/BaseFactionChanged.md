### Description

Fired when the base faction of `_Target` changes from `_OldFaction` to `_NewFaction` (e.g. via call [SetFaction](../Calls/SetFaction.md)).

### Full Definitions

`event BaseFactionChanged((CHARACTER)_Target, (FACTION)_OldFaction, (FACTION)_NewFaction)`

### Example(s)

```
IF
BaseFactionChanged(_DrowCommander, _, (FACTION)_AttackRaiders_Fighters)
THEN
PROC_AttackOnDen_StartCombat();
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+BaseFactionChanged)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=BaseFactionChanged)
- [Source](https://docs.baldursgate3.game/index.php?title=BaseFactionChanged)
