### Description

Returns the `_DirectInventoryOwner` of instances of a specific `_Object`.

**Return Values:**

- `_DirectInventoryOwner`**:**
  - The **GUIDSTRING** of the owner.

### Further Information

`_Object` and `_DirectInventoryOwner` can be either a character or an item.

### Full Definitions

`query GetDirectInventoryOwner((GUIDSTRING)_Object, [out](GUIDSTRING)_DirectInventoryHolder)`

### Example(s)

```
IF
FlagSet((FLAG)DoSomethingToItemXOwner_00000000-0000-0000-0000-000000000000, _, _)
AND
GetDirectInventoryOwner(ItemX_00000000-0000-0000-0000-000000000000, _InventoryOwner)
AND
IsCharacter(_InventoryOwner, 1)
THEN
//Do whatever you want to the character that is the _InventoryOwner 
//Will not do anything if the _InventoryOwner is an Item
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetDirectInventoryOwner)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetDirectInventoryOwner)
- [Source](https://docs.baldursgate3.game/index.php?title=GetDirectInventoryOwner)
