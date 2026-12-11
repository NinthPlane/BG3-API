### Description

Returns the spell of a specific spell set if any. If no spell can be found the query will fail.

Parameters:

- `_SpellSetID`: ID of the spell set.
- `_SpellIndex`: index containing the spell in the spell set.
- `_SpellID`: returns the spell name in the `_SpellIndex` of the `_SpellSetID`.

### Further Information

Spell sets can be found and created in the stats editor under `"ModName"/SpellData/SpellSet`.

### Full Definitions

`query GetSpellFromSet((STRING)_SpellSetID, (INTEGER)_SpellIndex, [out](STRING)_SpellID)`

### Example(s)

```
PROC
PROC_PartyFollower_AddDefaultActions((CHARACTER)_Follower, (STRING)_SpellSet, (INTEGER)_ActionIndex)
AND
GetSpellFromSet(_SpellSet,_ActionIndex,_Action)
AND
IntegerSum(_ActionIndex,1,_NextActionIndex)
THEN
PROC_PartyFollower_AddAction(_Follower,_Action);
PROC_PartyFollower_AddDefaultActions(_Follower,_SpellSet,_NextActionIndex);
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
- [HasSpell](HasSpell.md)
- [IsSpellActive](IsSpellActive.md)
- [SpellHasSpellFlag](SpellHasSpellFlag.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetSpellFromSet)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetSpellFromSet)
- [Source](https://docs.baldursgate3.game/index.php?title=GetSpellFromSet)
