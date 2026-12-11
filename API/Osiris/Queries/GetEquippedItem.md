### Description

Returns in `_ItemGUID` the item equipped by `_Character` in slot `_Slotname`, if any.

### Further Information

**Success/Failure**: Fails if `_Character` does not exist, or if no item is equipped in `_Slotname`.

The valid values for `_Slotname` are:

- Helmet
- Amulet
- Breast
- Belt
- Gloves
- Leggings
- Boots
- Weapon
- Shield
- Ring
- Ring2

### Full Definitions

`query GetEquippedItem((CHARACTER)_Character, (STRING)_Slotname, [out](ITEM)_Item)`

### Example(s)

```
IF
FlagSet((FLAG)_Laezel_State_NoOffhandWeaponBehaviourActive, _, _)
AND
GetEquippedItem((CHARACTER)_Player_Laezel, "Melee Offhand Weapon", _OffhandItem)
THEN
DB_CAMP_Laezel_TemporaryUnequippedOffhand((ITEM)_OffhandItem);
Unequip((CHARACTER)_Player_Laezel, _OffhandItem);
```

### See Also

- [GetEquippedWeapon](GetEquippedWeapon.md)
- [GetEquippedShield](GetEquippedShield.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetEquippedItem)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetEquippedItem)
- [Source](https://docs.baldursgate3.game/index.php?title=GetEquippedItem)
