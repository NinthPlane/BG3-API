### Description

Thrown when a character or item's hit points change *if* they currently have a shapeshift form active ***that modifies HP*** (i.e., a shapeshift form that results in restoring the original form and original HP when the shapeshift form is reduced to 0 HP). This event replaces the regular [HitpointsChanged](HitpointsChanged.md) event in such cases.

- `_Entity`: The character or item whose hit points changed.
- `_Percentage`: The character or item's remaining HP percentage after the change.

### Further Information

- No regular [HitpointsChanged](HitpointsChanged.md) event is thrown when this event fires.
- [GetHitpoints](../Queries/GetHitpoints.md), [SetHitpoints](../Calls/SetHitpoints.md) and related APIs do always work on the current form, regardless of whether it's a shapeshift or not.

### Full Definitions

`event ShapeshiftedHitpointsChanged((GUIDSTRING)_Entity, (REAL)_Percentage)`

### Example(s)

```
IF
ShapeshiftedHitpointsChanged(_DevilishOx, _NewHP)
AND
_NewHP <= 0.0
THEN
Die((CHARACTER)_DevilishOx, DEATHTYPE.Acid, 0);
CreateExplosion((CHARACTER)_DevilishOx, "Projectile_PhasmExplosion", -1,(CHARACTER)_DevilishOx);
PlayEffect((CHARACTER)_DevilishOx, (EFFECTRESOURCE)_VFX_Spells_Cast_Damage_Acid_GlyphOfWarding_Impact_01, "Dummy_Root");
```

### See Also

- [AttackedBy](AttackedBy.md)
- [HitpointsChanged](HitpointsChanged.md)
- [GetHitpoints](../Queries/GetHitpoints.md)
- [GetHitpointsPercentage](../Queries/GetHitpointsPercentage.md)
- [SetHitpoints](../Calls/SetHitpoints.md)
- [SetHitpointsPercentage](../Calls/SetHitpointsPercentage.md)
- [StatusApplied](StatusApplied.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ShapeshiftedHitpointsChanged)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ShapeshiftedHitpointsChanged)
- [Source](https://docs.baldursgate3.game/index.php?title=ShapeshiftedHitpointsChanged)
