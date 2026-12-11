### Description

Check if a character has a spell or not.

Parameters:

- `_Character`: character to check.
- `_Spell`: name of the spell, including the category to which it pertains (for example `Target_FindFamiliar_Dog`).
- `_Bool`: returns 1 if they have it or 0 if not.

### Full Definitions

`query HasSpell((CHARACTER)_Character, (STRING)_Spell, [out](INTEGER)_Bool)`

### Example(s)

```
IF
TagCleared((CHARACTER)_Char, (TAG)_FORBIDDENKNOWLEDGE)
AND
HasSpell(_Char, "Target_CursedTome_WakeTheDead", 1)
THEN
RemoveSpell(_Char, "Target_CursedTome_WakeTheDead", 1);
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
- [IsSpellActive](IsSpellActive.md)
- [SpellHasSpellFlag](SpellHasSpellFlag.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+HasSpell)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=HasSpell)
- [Source](https://docs.baldursgate3.game/index.php?title=HasSpell)
