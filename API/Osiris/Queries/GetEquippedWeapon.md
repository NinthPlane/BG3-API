### Description

Returns in `_ItemGUID` the weapon wielded by `_Character` in their right hand.

### Further Information

**Success/Failure**: Fails if `_Character` does not exist, or if the character is not wielding a weapon in their right hand.

This is equivalent to [GetEquippedItem](GetEquippedItem.md) for the **Weapon** slot.

### Full Definitions

`query GetEquippedWeapon((CHARACTER)_Character, [out](ITEM)_Item)`

### Example(s)

```
PROC
PROC_MOO_Jailbreak_DisarmPrisoner((CHARACTER)_Character)
AND
GetEquippedWeapon(_Character, _Item)
THEN
RequestDelete(_Item);
```

### See Also

- [GetEquippedShield](GetEquippedShield.md)
- [GetEquippedItem](GetEquippedItem.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetEquippedWeapon)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetEquippedWeapon)
- [Source](https://docs.baldursgate3.game/index.php?title=GetEquippedWeapon)
