### Description

Returns an integer of `0` or `1` if the character is proficient with an item.

### Full Definitions

`query IsProficientWith((CHARACTER)_Character, (ITEM)_Equipment, [out](INTEGER)_IsProficient)`

### Example(s)

```
PROC
PROC_EquipIfProficient((CHARACTER)_Char,(ITEM)_Weapon)
AND
IsProficientWith(_Char, _Weapon, 1)
THEN
Equip(_Char, _Weapon);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsProficientWith)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsProficientWith)
- [Source](https://docs.baldursgate3.game/index.php?title=IsProficientWith)
