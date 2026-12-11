### Description

Applies `_Damage` points of `_DamageType` damage to `_Object`.

If `_Source` is not ***NULL***, it will be considered as the source of the damage.

### Further Information

Supported damage types:

- **Bludgeoning**
- **Slashing**
- **Piercing**
- **Acid**
- **Thunder**
- **Fire**
- **Lightning**
- **Cold**
- **Psychic**
- **Poison**
- **Radiant**
- **Necrotic**
- **Force**

### Full Definitions

`call ApplyDamage((GUIDSTRING)_Object, (INTEGER)_Damage, (STRING)_DamageType, (GUIDSTRING)_Source)`

`call ApplyDamage((GUIDSTRING)_Object, (INTEGER)_Damage, (STRING)_DamageType)`

### Example(s)

```
PROC
PROC_DamagedByBoulder((GUIDSTRING) _Object)
AND
DB_BoulderAttacker(_Attacker)
THEN
ApplyDamage(_Object, 50, "Physical", _Attacker);
```

### See Also

- [AttackedBy](../Events/AttackedBy.md)
- [KilledBy](../Events/KilledBy.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ApplyDamage)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ApplyDamage)
- [Source](https://docs.baldursgate3.game/index.php?title=ApplyDamage)
