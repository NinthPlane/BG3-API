### Description

Check if a ranged weapon type is equipped.

### Further Information

You may check for `“Mainhand"`, `“Offhand"`, or `“Any"` if you want to check for either the Mainhand or Offhand.

### Full Definitions

`query HasRangedWeaponEquipped((GUIDSTRING)_Entity, (STRING)_Mainhand_Offhand_Any, [out](INTEGER)_Bool)`

### Example(s)

```
QRY
QRY_HasAnyWeaponEquipped((CHARACTER)_Char)
AND
HasMeleeWeaponEquipped(_Char,"Any",_Melee)
AND
HasRangedWeaponEquipped(_Char,"Any",_Ranged)
AND
DB_LogicOr(_Melee,_Ranged,1)
THEN
DB_NOOP(1);
```

### See Also

- [HasMeleeWeaponEquipped](HasMeleeWeaponEquipped.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+HasRangedWeaponEquipped)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=HasRangedWeaponEquipped)
- [Source](https://docs.baldursgate3.game/index.php?title=HasRangedWeaponEquipped)
