### Description

Check if the spell is visible for the character.

Parameters:

- `_Character`: character to check on if it’s visible or not.
- `_SpellID`: name of the spell, including the category to which it pertains (for example `Target_FindFamiliar_Dog`).
- `_Bool`: returns 1 if it’s visible or 0 if not.

### Further Information

It is good to check if the character has the spell with [HasSpell](HasSpell.md) before using this query.

### Full Definitions

`query CanShowSpellForCharacter((CHARACTER)_Character, (STRING)_SpellID, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_TryPlayerNightsongFirstTurn((CHARACTER)_Player)
AND
DB_OnlyOnce("KethericIntro_Finished")
AND
DB_Is_InCombat(_Player,_CombatId)
AND
DB_Is_InCombat(_Nightsong,_CombatId)
AND
CanShowSpellForCharacter((CHARACTER)_Player, "Target_Help", 1)
THEN
PROC_ShowUnifiedTutorialForPlayer(_Player, (UNIFIEDTUTORIAL)_Helping_Downed_Characters__Nightsong);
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
- [GetSpellFromSet](GetSpellFromSet.md)
- [HasSpell](HasSpell.md)
- [IsSpellActive](IsSpellActive.md)
- [SpellHasSpellFlag](SpellHasSpellFlag.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CanShowSpellForCharacter)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CanShowSpellForCharacter)
- [Source](https://docs.baldursgate3.game/index.php?title=CanShowSpellForCharacter)
