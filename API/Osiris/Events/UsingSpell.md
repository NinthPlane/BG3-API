### Description

The first event that gets thrown when a character or item starts casting a spell. At this point the spell casting can still fail.

Parameters:

- `_Caster`: who or what casted the spell. Items can also send these events.
- `_Spell`: name of the spell including its spell category (`Category_SpellName`).
- `_SpellType`: type of the spell.
- `_SpellElement`: element of the spell.
- `_StoryActionID`: story ID of the action of casting the spell. Can be useful to link casting a spell with applying a status.

### Further Information

The usual order of events when using and casting spells is:

- Start of casting the spell: `UsingSpell()`
- Optionally one or more of the following based on the spell target type(s), also immediately when starting the spell casting:
  - [UsingSpellInTrigger](UsingSpellInTrigger.md)
  - [UsingSpellAtPosition](UsingSpellAtPosition.md)
  - [UsingSpellOnTarget](UsingSpellOnTarget.md)
- If casting the spell is successful,
  - One [CastSpell](CastSpell.md) event for every target as the spell casting animations get played.
  - [CastedSpell](CastedSpell.md) when casting the spell finishes and all targets have been hit.
- If casting the spell fails:
  - [CastSpellFailed](CastSpellFailed.md)

If you wish to react to targets getting hit by spells, you can use [AttackedBy](AttackedBy.md) and match the `_StoryActionID` from one of the spell casting events. Note, however, that these events only fire once the game has determined whether or not the (complete) attack has killed the target (i.e., in case of a multi-attack spell like Magic Missile, until all missiles have been processed), so they will be delayed.

**List of spell types:**

- none
- cone
- multistrike
- projectile
- projectilestrike
- rush
- shout
- storm
- target
- teleportation
- wall
- throw

**List of spell elements:**

- Abjuration
- Conjuration
- Divination
- Enchantment
- Evocation
- Illusion
- Necromancy
- Transmutation

### Full Definitions

`event UsingSpell((GUIDSTRING)_Caster, (STRING)_Spell, (STRING)_SpellType, (STRING)_SpellElement, (INTEGER)_StoryActionID)`

### Example(s)

```
IF
UsingSpell(_Player, "_Hagspawn_SummonHusband", _, _, _)
AND
DB_HAG_SummonHusbandWand(_SummonHusbandWand)
AND
NOT GetInventoryOwner(_SummonHusbandWand, _Player)
THEN
ToInventory(_SummonHusbandWand, _Player, -1, 1, 1);
```

### See Also

- [UseSpell](../Calls/UseSpell.md)
- [AddSpell](../Calls/AddSpell.md)
- [RemoveSpell](../Calls/RemoveSpell.md)
- [UseSpellAtPosition](../Calls/UseSpellAtPosition.md)
- [CastedSpell](CastedSpell.md)
- [CastSpell](CastSpell.md)
- [CastSpellFailed](CastSpellFailed.md)
- [LearnedSpell](LearnedSpell.md)
- [StartedPreviewingSpell](StartedPreviewingSpell.md)
- [UsingSpellAtPosition](UsingSpellAtPosition.md)
- [UsingSpellInTrigger](UsingSpellInTrigger.md)
- [UsingSpellOnTarget](UsingSpellOnTarget.md)
- [CanLearnSpell](../Queries/CanLearnSpell.md)
- [CanShowSpellForCharacter](../Queries/CanShowSpellForCharacter.md)
- [GetSpellFromSet](../Queries/GetSpellFromSet.md)
- [HasSpell](../Queries/HasSpell.md)
- [IsSpellActive](../Queries/IsSpellActive.md)
- [SpellHasSpellFlag](../Queries/SpellHasSpellFlag.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+UsingSpell)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=UsingSpell)
- [Source](https://docs.baldursgate3.game/index.php?title=UsingSpell)
