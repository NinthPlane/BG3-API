### Description

Kills `_Target` (item or character) as if it died from `_DeathType`, coming from `_Source`. Depending on whether `_GenerateTreasure` is **1** or **0**, treasure will be generated as if a player killed `_Target` or not. If `_Immediate` is **1**, death animations will be skipped, otherwise they will be played as usual.

`_ImpactForce` is only used if `_Target` is an item, and is used for items that have a physically simulated destruction. In this case, if `_Source` is not NULL, the source is also used to determine the direction from which the impact force gets applied.

Depending on the death type, the corpse and its pose can be different. Possible death types are:

- **DEATHTYPE.None**: no specific death type/default.
- **DEATHTYPE.Acid**: Died from acid/poison damage.
- **DEATHTYPE.Chasm**: Died from falling into a chasm.
- **DEATHTYPE.DoT**: Damage-over-Time.
- **DEATHTYPE.Electrocution**: Died from electricity damage.
- **DEATHTYPE.Explode**: Died from an explosion.
- **DEATHTYPE.Falling**: Died from falling.
- **DEATHTYPE.Incinerate**: Burnt to death.
- **DEATHTYPE.KnockedDown**: A special death state for characters who died while knocked-down (so they don't fall down all over again).
- **DEATHTYPE.LifeTime**: Summon's lifetime ran out.
- **DEATHTYPE.Necrotic**: Died from necrotic damage.
- **DEATHTYPE.Physical**: Died from physical damage.
- **DEATHTYPE.Psychic**: Died from psychic damage.
- **DEATHTYPE.Radiant**: Died from radiant damage.
- **DEATHTYPE.CinematicDeath**: (temporary) death pose by the goblin kids in their dialog.

### Further Information

- If `_Target` is an item
  - this call will destroy it in game world terms: the item will break, and if any "Destroy Actions" are defined for this item in the side bar (such as transforming to a different root template), these will be performed.
  - see [Exists](../Queries/Exists.md) for information on whether the item will still exist as far as the game engine is concerned after it has been destroyed.

### Full Definitions

`call Die((GUIDSTRING)_Target, (DEATHTYPE)_DeathType, (GUIDSTRING)_Source, (INTEGER)_GenerateTreasure, (INTEGER)_Immediate, (REAL)_ImpactForce)`

`call Die((GUIDSTRING)_Target, (DEATHTYPE)_DeathType, (GUIDSTRING)_Source, (INTEGER)_GenerateTreasure, (INTEGER)_Immediate)`

`call Die((GUIDSTRING)_Target, (DEATHTYPE)_DeathType, (GUIDSTRING)_Source)`

`call Die((GUIDSTRING)_Target)`

### Example(s)

```
IF
FlagSet(_Flag)
THEN
Die((GUIDSTRING)_Target, (DEATHTYPE)_DeathType, (GUIDSTRING)_Source, (INTEGER)_GenerateTreasure, (INTEGER)_Immediate, (REAL)_ImpactForce);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Die)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Die)
- [Source](https://docs.baldursgate3.game/index.php?title=Die)
