### Description

Returns in `_ItemGUID` the shield wielded by `_Character` in their left hand.

### Further Information

**Success/Failure**: Fails if `_Character` does not exist, or if the character has no item in their left hand.

This is similar to [GetEquippedItem](GetEquippedItem.md) for the **Shield** slot, except **only** for shield items.

### Full Definitions

`query GetEquippedShield((CHARACTER)_Character, [out](ITEM)_Item)`

### Example(s)

```
PROC
PROC_MOO_Jailbreak_DisarmPrisoner((CHARACTER)_Character)
AND
GetEquippedShield(_Character, _Item)
THEN
RequestDelete(_Item);
```

### See Also

- [GetEquippedWeapon](GetEquippedWeapon.md)
- [GetEquippedItem](GetEquippedItem.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetEquippedShield)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetEquippedShield)
- [Source](https://docs.baldursgate3.game/index.php?title=GetEquippedShield)
