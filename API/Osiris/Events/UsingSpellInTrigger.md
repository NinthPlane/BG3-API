### Description

Event sent when a character uses a spell on a target and the later is inside a trigger. `UsingSpellInTrigger()` is only thrown if the target is inside a **global** trigger.

Parameters:

- `_Caster`: who or what casted the spell. Items can also send these events.
- `_Spell`: name of the spell including its spell category (`Category_SpellName`).
- `_SpellType`: type of the spell.
- `_SpellElement`: element of the spell.
- `_Trigger`: trigger in which the target is inside.
- `_StoryActionID`: story ID of the action of casting the spell. Can be useful to link casting a spell with applying a status.

### Further Information

If there are overlapping global triggers, you will only get an event for the first trigger encountered by code when looking for one (which one it is, is undefined).

If a spell has multiple targets, you can get multiple events for the same spell casting action.

A list with all the spell types and elements can be found in [UsingSpell](UsingSpell.md).

### Full Definitions

`event UsingSpellInTrigger((GUIDSTRING)_Caster, (STRING)_Spell, (STRING)_SpellType, (STRING)_SpellElement, (TRIGGER)_Trigger, (INTEGER)_StoryActionID)`

### Example(s)

```
IF
UsingSpellInTrigger(_Lab_TrappedDevourer,"Projectile_Jump",_,_,(TRIGGER)_DevourerJumpStartTrigger, _ID)
AND
IsInTrigger(_Lab_TrappedDevourer, (TRIGGER)_DevourerJumpStartTrigger,1)
AND
DB_TUT_Lab_UsJumping(1)
THEN
DB_TUT_Lab_UsJumpID(_ID);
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
- [UsingSpell](UsingSpell.md)
- [UsingSpellAtPosition](UsingSpellAtPosition.md)
- [UsingSpellOnTarget](UsingSpellOnTarget.md)
- [CanLearnSpell](../Queries/CanLearnSpell.md)
- [CanShowSpellForCharacter](../Queries/CanShowSpellForCharacter.md)
- [GetSpellFromSet](../Queries/GetSpellFromSet.md)
- [HasSpell](../Queries/HasSpell.md)
- [IsSpellActive](../Queries/IsSpellActive.md)
- [SpellHasSpellFlag](../Queries/SpellHasSpellFlag.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+UsingSpellInTrigger)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=UsingSpellInTrigger)
- [Source](https://docs.baldursgate3.game/index.php?title=UsingSpellInTrigger)
