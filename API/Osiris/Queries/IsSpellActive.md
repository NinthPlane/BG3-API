### Description

Check if a character has a spell prepared or not from their spellbook.

Parameters:

- `_Character`: character to check.
- `_SpellID`: name of the spell including its spell category (`Category_SpellName`).
- `_Bool`: returns 1 if the spell is prepared or 0 if not.

### Full Definitions

`query IsSpellActive((GUIDSTRING)_Character, (STRING)_SpellID, [out](INTEGER)_Bool)`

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
- [SpellHasSpellFlag](SpellHasSpellFlag.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsSpellActive)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsSpellActive)
- [Source](https://docs.baldursgate3.game/index.php?title=IsSpellActive)
