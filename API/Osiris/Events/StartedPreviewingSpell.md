### Description

Thrown when a character is preparing to cast a spell, but have not casted it yet. This is when selecting a spell and previewing it.

Parameters:

- `_Caster`: who or what casted the spell. Items can also send these events.
- `_Spell`: name of the spell including its spell category (`Category_SpellName`).
- `_IsMostPowerful`: is the previewed spell the most powerful version of it.
- `_HasMultipleLevels`: can it be casted with a higher level or not.

### Further Information

`StartedPreviewingSpell()` should only be used for logic that has to run only the moment the preview appears, since there is no event thrown if the use of the spell is cancelled.

### Full Definitions

`event StartedPreviewingSpell((GUIDSTRING)_Caster, (STRING)_Spell, (INTEGER)_IsMostPowerful, (INTEGER)_HasMultipleLevels)`

### Example(s)

```
IF
StartedPreviewingSpell((CHARACTER)_Player,"Target_ViciousMockery",_, _)
AND
DB_IsOrWasInParty(_Player)
THEN
PROC_TryStartSpellVocalAD((DIALOGRESOURCE)_SpellVocalComponent_ViciousMockery_Prepare,_Player);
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
- [UsingSpell](UsingSpell.md)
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

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StartedPreviewingSpell)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=StartedPreviewingSpell)
- [Source](https://docs.baldursgate3.game/index.php?title=StartedPreviewingSpell)
