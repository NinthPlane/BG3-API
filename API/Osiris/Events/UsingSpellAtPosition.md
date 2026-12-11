### Description

Event sent when a character uses a spell targeting a position in the world.

Parameters:

- `_Caster`: who or what casted the spell. Items can also send these events.
- `_X`, `_Y`, `_Z`: coordinates of the spell.
- `_Spell`: name of the spell including its spell category (`Category_SpellName`).
- `_SpellType`: type of the spell.
- `_SpellElement`: element of the spell.
- `_StoryActionID`: story ID of the action of casting the spell. Can be useful to link casting a spell with applying a status.

### Further Information

List of spell types and elements can be found in [UsingSpell](UsingSpell.md).

### Full Definitions

`event UsingSpellAtPosition((GUIDSTRING)_Caster, (REAL)_X, (REAL)_Y, (REAL)_Z, (STRING)_Spell, (STRING)_SpellType, (STRING)_SpellElement, (INTEGER)_StoryActionID)`

### Example(s)

```
IF
UsingSpellAtPosition(_Player, _X, _Y, _Z, "Projectile_Jump", _, _, _StoryID)
AND
DB_CurrentLevel("WLD_Main_A")
AND
DB_PartyMembers((CHARACTER)_Player)
AND
DB_GOB_FestivSleepers_JumpTrigger(_Trigger)
AND
DB_InRegion(_Player, _Trigger)
AND
PositionIsInTrigger(_X, _Y, _Z, _Trigger, 1)
THEN
DB_GOB_FestivSleepers_JumpNear(_Player, _StoryID, _X, _Y, _Z);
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
- [UsingSpellInTrigger](UsingSpellInTrigger.md)
- [UsingSpellOnTarget](UsingSpellOnTarget.md)
- [CanLearnSpell](../Queries/CanLearnSpell.md)
- [CanShowSpellForCharacter](../Queries/CanShowSpellForCharacter.md)
- [GetSpellFromSet](../Queries/GetSpellFromSet.md)
- [HasSpell](../Queries/HasSpell.md)
- [IsSpellActive](../Queries/IsSpellActive.md)
- [SpellHasSpellFlag](../Queries/SpellHasSpellFlag.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+UsingSpellAtPosition)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=UsingSpellAtPosition)
- [Source](https://docs.baldursgate3.game/index.php?title=UsingSpellAtPosition)
