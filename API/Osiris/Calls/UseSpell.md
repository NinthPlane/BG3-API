### Description

Makes a character use a spell or skill on a target.

Parameters:

- `_Character`: caster of the spell.
- `_SpellID`: name of the spell including its spell category (`Category_SpellName`).
- `_Target`: target to which the spell aims. Can also be the caster.
- `_Target2` (optional): any additional targets. If not specified it will be NULL by default.
- `_WithoutMove` (optional): set to 1 for the caster to not move if needed to be in range. Set to 0 by default.

### Further Information

Casting a spell from Osiris will always ignore any pre-conditions, like if the character does not have access to it by default or if they don’t have any resources to cast it.

### Full Definitions

`call UseSpell((GUIDSTRING)_Caster, (STRING)_SpellID, (GUIDSTRING)_Target, (GUIDSTRING)_Target2, (INTEGER)_WithoutMove)`

`call UseSpell((GUIDSTRING)_Caster, (STRING)_SpellID, (GUIDSTRING)_Target, (GUIDSTRING)_Target2)`

`call UseSpell((GUIDSTRING)_Caster, (STRING)_SpellID, (GUIDSTRING)_Target)`

### Example(s)

```
IF
StatusRemoved((CHARACTER)_Cultist,"SNIPING_AIMING",_,_)
AND
QRY_PartyMemberIsInRitualSight()
THEN
UseSpell(_Cultist,"PowerWordKill_Ritual", _Cultist);
```

### See Also

- [AddSpell](AddSpell.md)
- [RemoveSpell](RemoveSpell.md)
- [UseSpellAtPosition](UseSpellAtPosition.md)
- [CastedSpell](../Events/CastedSpell.md)
- [CastSpell](../Events/CastSpell.md)
- [CastSpellFailed](../Events/CastSpellFailed.md)
- [LearnedSpell](../Events/LearnedSpell.md)
- [StartedPreviewingSpell](../Events/StartedPreviewingSpell.md)
- [UsingSpell](../Events/UsingSpell.md)
- [UsingSpellAtPosition](../Events/UsingSpellAtPosition.md)
- [UsingSpellInTrigger](../Events/UsingSpellInTrigger.md)
- [UsingSpellOnTarget](../Events/UsingSpellOnTarget.md)
- [CanLearnSpell](../Queries/CanLearnSpell.md)
- [CanShowSpellForCharacter](../Queries/CanShowSpellForCharacter.md)
- [GetSpellFromSet](../Queries/GetSpellFromSet.md)
- [HasSpell](../Queries/HasSpell.md)
- [IsSpellActive](../Queries/IsSpellActive.md)
- [SpellHasSpellFlag](../Queries/SpellHasSpellFlag.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+UseSpell)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=UseSpell)
- [Source](https://docs.baldursgate3.game/index.php?title=UseSpell)
