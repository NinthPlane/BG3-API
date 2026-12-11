### Description

Entity that has started casting a spell.

Parameters:

- `_Caster`: who or what is casting the spell. Items can also send these events.
- `_Spell`: name of the spell including its spell category (`Category_SpellName`).
- `_SpellType`: type of the spell.
- `_SpellElement`: element of the spell.
- `_StoryActionID`: story ID of the action of casting the spell. Can be useful to link casting a spell with applying a status.

### Further Information

List of spell types and elements can be found in [UsingSpell](UsingSpell.md).

### Full Definitions

`event CastSpell((GUIDSTRING)_Caster, (STRING)_Spell, (STRING)_SpellType, (STRING)_SpellElement, (INTEGER)_StoryActionID)`

### Example(s)

```
IF
CastSpell((CHARACTER)_Player, "Raphael_RestoreSoul",_,_,_)
AND
DB_Players(_Player)
AND
QRY_OnlyOnce("SoulRestored")
THEN
PROC_TryStartAD((DIALOGRESOURCE)_AD_Raphael_Combat_SoulIsBack, _Monitor);
```

### See Also

- [UseSpell](../Calls/UseSpell.md)
- [AddSpell](../Calls/AddSpell.md)
- [RemoveSpell](../Calls/RemoveSpell.md)
- [UseSpellAtPosition](../Calls/UseSpellAtPosition.md)
- [CastedSpell](CastedSpell.md)
- [CastSpellFailed](CastSpellFailed.md)
- [LearnedSpell](LearnedSpell.md)
- [StartedPreviewingSpell](StartedPreviewingSpell.md)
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

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CastSpell)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CastSpell)
- [Source](https://docs.baldursgate3.game/index.php?title=CastSpell)
