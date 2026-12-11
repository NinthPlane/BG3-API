### Description

Check if a spell has a flag set or not.

Parameters:

- `_SpellID`: name of the spell including its spell category (`Category_SpellName`).
- `_SpellFlag`: name of the spell flag to check.
- `_HasFlag`: returns 1 if the flag is set for that spell or 0 if not.

### Further Information

Spell flags can be found in the `SpellFlags` field of a spell’s definition in the stats editor.

### Full Definitions

`query SpellHasSpellFlag((STRING)_SpellID, (STRING)_SpellFlag, [out](INTEGER)_HasFlag)`

### Example(s)

```
IF
UsingSpellOnTarget(_Player,_DyingSmuggler,_Spell,_,_,_)
AND
DB_DyingAttacker((CHARACTER)_DyingSmuggler)
AND
NOT DB_DyingDialogStarted(_)
AND
SpellHasSpellFlag(_Spell,"IsHarmful",0)
AND
QRY_SelectAndStartDialog(_DyingSmuggler,_Player)
THEN
DB_DyingDialogStarted(1);
```

### See Also

- [UseSpell](../Calls/UseSpell.md)
- [AddSpell](../Calls/AddSpell.md)
- [RemoveSpell](../Calls/RemoveSpell.md)
- [UseSpellAtPosition](../Calls/UseSpellAtPosition.md)
- [CastedSpell](../Events/CastedSpell.md)
- [CastSpell](../Events/CastSpell.md)
- [CastSpellFailed](../Events/CastSpellFailed.md)
- [LearnedSpell](../Events/LearnedSpell.md)
- [StartedPreviewingSpell](../Events/StartedPreviewingSpell.md)
- [UsingSpell](../Events/UsingSpell.md)
- [UsingSpellAtPosition](../Events/UsingSpellAtPosition.md)
- [UsingSpellInTrigger](../Events/UsingSpellInTrigger.md)
- [UsingSpellOnTarget](../Events/UsingSpellOnTarget.md)
- [CanLearnSpell](CanLearnSpell.md)
- [CanShowSpellForCharacter](CanShowSpellForCharacter.md)
- [GetSpellFromSet](GetSpellFromSet.md)
- [HasSpell](HasSpell.md)
- [IsSpellActive](IsSpellActive.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SpellHasSpellFlag)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SpellHasSpellFlag)
- [Source](https://docs.baldursgate3.game/index.php?title=SpellHasSpellFlag)
