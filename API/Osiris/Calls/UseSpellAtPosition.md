### Description

Makes a character use a spell or skill aimed at a specific position.

Parameters:

- `_Caster`: character casting of the spell.
- `_SpellID`: name of the spell including its spell category (`Category_SpellName`).
- `_X`, `_Y`, `_Z`: coordinates in which the spell will land.
- `_WithoutMove` (optional): set to 1 for the caster to not move if needed to be in range. Set to 0 by default.

### Further Information

As in [UseSpell](UseSpell.md), casting a spell from Osiris will always ignore any pre-conditions.

### Full Definitions

`call UseSpellAtPosition((GUIDSTRING)_Caster, (STRING)_SpellID, (REAL)_X, (REAL)_Y, (REAL)_Z, (INTEGER)_WithoutMove)`

`call UseSpellAtPosition((GUIDSTRING)_Caster, (STRING)_SpellID, (REAL)_X, (REAL)_Y, (REAL)_Z)`

### Example(s)

```
IF
StatusApplied(_Bow, "DIPPED_FIRE", _, _)
AND
DB_OnlyOnce("FuseLight")
AND
GetEquippedWeapon(_ZhentDungeon_Zhent02, (ITEM)_Bow)
AND
GetPosition(_ZhentDungeon_Fuse_013, _X, _Y, _Z)
THEN
PROC_PLA_ZhentDungeon_ExplosivesTriggered();
UseSpellAtPosition(_ZhentDungeon_Zhent02, "Projectile_MainHandAttack", _X, _Y, _Z);
NOT DB_OnlyOnce("FuseLight");
```

### See Also

- [UseSpell](UseSpell.md)
- [AddSpell](AddSpell.md)
- [RemoveSpell](RemoveSpell.md)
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

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+UseSpellAtPosition)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=UseSpellAtPosition)
- [Source](https://docs.baldursgate3.game/index.php?title=UseSpellAtPosition)
