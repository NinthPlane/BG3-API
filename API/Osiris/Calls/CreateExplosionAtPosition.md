### Description

Shoots the projectile `_SkillID` at position (`_X`, `_Y`, `_Z`) as if it was cast by a caster of level `_CasterLevel`. The Log will report it as being cast by `_Caster`.

### Further Information

- If `_SkillID` is not a projectile skill, this call will not do anything.
- If `_CasterLevel` is <= 0, it will be set to the level of the trigger/item. If those are also <= 0, then the level trigger they are in will be used, if any (in case of an item in a container/inventory, the level trigger around that container/character will be used). If there was no level trigger or the result is still <= 0, then the level defined in the stats for the skill will be used. If that too does not exist or is <= 0, then this call will not do anything.
- It is recommended to use [CreateExplosion](CreateExplosion.md) where possible, using a trigger or other entity as a target. `CreateExplosionAtPosition` is best used if you need to create an offset from a target location, or can’t target an entity for some reason.

### Full Definitions

`call CreateExplosionAtPosition((REAL)_X, (REAL)_Y, (REAL)_Z, (STRING)_SpellID, (INTEGER)_CasterLevel, (GUIDSTRING)_Caster)`

`call CreateExplosionAtPosition((REAL)_X, (REAL)_Y, (REAL)_Z, (STRING)_SpellID, (INTEGER)_CasterLevel)`

### Example(s)

```
IF
TimerFinished(_Str)
AND
DB_Combat_ExplodeOnDeath_ExplodeAfterTimer(_Str, _Char, _ExplodeSpell, _ExplodeHeightOffset)
AND
GetPosition(_Char,_X,_Y,_Z)
AND
RealSum(_Y,_ExplodeHeightOffset,_NewY)
THEN
NOT DB_Combat_ExplodeOnDeath_ExplodeAfterTimer(_Str, _Char, _ExplodeSpell, _ExplodeHeightOffset);
CreateExplosionAtPosition(_X,_NewY,_Z,_ExplodeSpell,1,_Char);
```

### See Also

- [CreateExplosion](CreateExplosion.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CreateExplosionAtPosition)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CreateExplosionAtPosition)
- [Source](https://docs.baldursgate3.game/index.php?title=CreateExplosionAtPosition)
