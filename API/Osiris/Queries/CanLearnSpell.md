### Description

Checks if a character can learn a spell or not from an item, usually for wizards finding scrolls.

Parameters:

- `_Character`: character to check on if they can learn it or not.
- `_Item`: item that has the spell.
- `_ValidateGoldCost`: consider if the character has enough money or not. If set to 0 it will skip the validation.
- `_Bool`: returns 1 if they can learn it or 0 if not.

### Full Definitions

`query CanLearnSpell((CHARACTER)_Character, (ITEM)_Item, (INTEGER)_ValidateGoldCost, [out](INTEGER)_Bool)`

### Example(s)

```
IF
AddedTo(_Item, _Player, _)
AND
DB_Players((CHARACTER)_Player)
AND
QRY_IsExistingItem(_Item, 1)
AND
IsTagged(_Item, (TAG)_SCROLL, 1)
AND
CanLearnSpell(_Player, (ITEM)_Item, 0, 1)
THEN
PROC_ShowUnifiedTutorialForPlayer(_Player, (UNIFIEDTUTORIAL)_Learning_Spells);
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
- [CanShowSpellForCharacter](CanShowSpellForCharacter.md)
- [GetSpellFromSet](GetSpellFromSet.md)
- [HasSpell](HasSpell.md)
- [IsSpellActive](IsSpellActive.md)
- [SpellHasSpellFlag](SpellHasSpellFlag.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CanLearnSpell)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CanLearnSpell)
- [Source](https://docs.baldursgate3.game/index.php?title=CanLearnSpell)
