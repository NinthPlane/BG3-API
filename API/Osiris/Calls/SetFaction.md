### Description

Set the **base faction** of `_Target` to `_Faction`.

The **base faction** is the faction of an entity set by this Osiris `SetFaction` call or by Anubis `SetFaction` call, or if that never happened, the faction assigned to the entity directly in the editor in the “**Faction**” property.

### Full Definitions

`call SetFaction((GUIDSTRING)_Target, (FACTION)_Faction)`

### Example(s)

```
IF
DialogEnded(_RaidersArriveBeforeFight, _ID)
THEN
SetFaction(_DrowCommander, (FACTION)_AttackRaiders_Fighters);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetFaction)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetFaction)
- [Source](https://docs.baldursgate3.game/index.php?title=SetFaction)
