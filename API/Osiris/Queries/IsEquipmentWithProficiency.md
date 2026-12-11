### Description

Check if an item is for an assigned equipment proficiency.

### Further Information

Example Proficiencies:

- `"Maces"`
- `"Longswords"`
- `"Warhammers"`
- `"Battleaxes"`
- `"Clubs"`
- `"Daggers"`
- `"Staffs"`

### Full Definitions

`query IsEquipmentWithProficiency((ITEM)_Item, (STRING)_ProficiencyGroup, [out](INTEGER)_Bool)`

### Example(s)

```
IF
ItemEnteredTrigger(_Weapon, _ItemTrigger, _)
AND
DB_TrackedWeaponTypesAndFlags(_WeaponType, _Flag)
AND
IsEquipmentWithProficiency(_Weapon, _WeaponType, 1)
THEN
SetFlag(_Flag);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsEquipmentWithProficiency)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsEquipmentWithProficiency)
- [Source](https://docs.baldursgate3.game/index.php?title=IsEquipmentWithProficiency)
