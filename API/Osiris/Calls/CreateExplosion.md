### Description

Shoots the projectile `_SkillID` at `_Target` as if it was cast by a caster of level `_CasterLevel`. The Log will report it as being cast by `_Caster`.

### Further Information

- If `_Target` is an item, the projectile impact is at half the height of the item. If the item is in a container or character's inventory, the impact will be at the location and half the height of that container/character instead.
- If `_Target` is a trigger, the projectile impact is at the Position of the trigger.
- If `_SkillID` is not a projectile skill, this call will not do anything.
- If `_CasterLevel` is <= 0, it will be set to the level of the trigger/item. If those are also <= 0, then the level trigger they are in will be used, if any (in case of an item in a container/inventory, the level trigger around that container/character will be used). If there was no level trigger or the result is still <= 0, then the level defined in the stats for the skill will be used. If that too does not exist or is <= 0, then this call will not do anything.

### Full Definitions

`call CreateExplosion((GUIDSTRING)_Target, (STRING)_SpellID, (INTEGER)_CasterLevel, (GUIDSTRING)_Caster)`

`call CreateExplosion((GUIDSTRING)_Target, (STRING)_SpellID, (INTEGER)_CasterLevel)`

### Example(s)

```
IF
StatusApplied(_Kobold, "BREWERYKOBOLDS_FIREWINEBELLY_TECHNICAL", _, _)
THEN
CreateExplosion(_Kobold,"Projectile_BreweryKobolds_FirewineBelly_Explosion",-1,_Kobold);
```

### See Also

- [CreateExplosionAtPosition](CreateExplosionAtPosition.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CreateExplosion)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CreateExplosion)
- [Source](https://docs.baldursgate3.game/index.php?title=CreateExplosion)
