### Description

Sets the target of the first teleport use action of `_Source` to `_TeleportTarget`. If `_TeleportTarget` is NULL', it clears the override again (if any).

### Further Information

- If the target is an item or character that's in an inventory, on teleporting the the `_Source` will be teleported to the outermost container/character holding said character/item.
- If `_Source` does not have a teleport use action (more info about that in GetTeleportTarget), this call will not do anything.

### Full Definitions

`call SetTeleportTargetOverride((ITEM)_Source, (GUIDSTRING)_TeleportTarget)`

### Example(s)

```
IF
DB_GLO_Spells_SpawningArcaneGate(_ArcaneGateOne,_Character)
AND
DB_GLO_Spells_SpawningArcaneGate(_ArcaneGateTwo,_Character)
AND
_ArcaneGateOne != _ArcaneGateTwo
THEN
SetTeleportTargetOverride(_ArcaneGateOne, _ArcaneGateTwo);
SetTeleportTargetOverride(_ArcaneGateTwo, _ArcaneGateOne);
```

### See Also

- [GetTeleportTarget](../Queries/GetTeleportTarget.md)
- [Teleported](../Events/Teleported.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetTeleportTargetOverride)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetTeleportTargetOverride)
- [Source](https://docs.baldursgate3.game/index.php?title=SetTeleportTargetOverride)
