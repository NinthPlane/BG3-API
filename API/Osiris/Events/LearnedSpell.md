### Description

Sent when a character learns a new spell.

Parameters:

- `_Character`: character learning the spell.
- `_Spell`: name of the spell learned.

### Full Definitions

`event LearnedSpell((CHARACTER)_Character, (STRING)_Spell)`

### Example(s)

```
IF
LearnedSpell(_Player, "ThayanCellar_SummonQuasit")
AND
NOT DB_GlobalFlag((FLAG)_Quasit_State_LearnedSpell)
THEN
PROC_GlobalSetFlagAndCache((FLAG)_Quasit_State_LearnedSpell);
```

### See Also

- [UseSpell](../Calls/UseSpell.md)
- [AddSpell](../Calls/AddSpell.md)
- [RemoveSpell](../Calls/RemoveSpell.md)
- [UseSpellAtPosition](../Calls/UseSpellAtPosition.md)
- [CastedSpell](CastedSpell.md)
- [CastSpell](CastSpell.md)
- [CastSpellFailed](CastSpellFailed.md)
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

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+LearnedSpell)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=LearnedSpell)
- [Source](https://docs.baldursgate3.game/index.php?title=LearnedSpell)
