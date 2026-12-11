### Description

Event sent when a character uses a spell on a target.

Parameters:

- `_Caster`: who or what casted the spell. Items can also send these events.
- `_Target`: target of the spell.
- `_Spell`: name of the spell including its spell category (`Category_SpellName`).
- `_SpellType`: type of the spell.
- `_SpellElement`: element of the spell.
- `_StoryActionID`: story ID of the action of casting the spell. Can be useful to link casting a spell with applying a status.

### Further Information

List of spell types and elements can be found in [UsingSpell](UsingSpell.md).

### Full Definitions

`event UsingSpellOnTarget((GUIDSTRING)_Caster, (GUIDSTRING)_Target, (STRING)_Spell, (STRING)_SpellType, (STRING)_SpellElement, (INTEGER)_StoryActionID)`

### Example(s)

```
IF
UsingSpellOnTarget((CHARACTER)_Hag,(CHARACTER)_Target,"Target_HAG_ViciousMockery",_,_,_)
AND
IsSummon(_Target,0)
AND
IsEnemy(_Hag,_Target,1)
THEN
PROC_TryStartAD((DIALOGRESOURCE)_HagLair_AD_ViciousMockery,_Hag,_Target);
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
- [UsingSpellInTrigger](UsingSpellInTrigger.md)
- [CanLearnSpell](../Queries/CanLearnSpell.md)
- [CanShowSpellForCharacter](../Queries/CanShowSpellForCharacter.md)
- [GetSpellFromSet](../Queries/GetSpellFromSet.md)
- [HasSpell](../Queries/HasSpell.md)
- [IsSpellActive](../Queries/IsSpellActive.md)
- [SpellHasSpellFlag](../Queries/SpellHasSpellFlag.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+UsingSpellOnTarget)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=UsingSpellOnTarget)
- [Source](https://docs.baldursgate3.game/index.php?title=UsingSpellOnTarget)
