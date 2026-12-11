### Description

Returns the `_FirstInventoryCharacterHolder` of a specific `_Object`. Containers and corpses have their own inventories even when carried; if the `_Object` is in one of these, it will look up the chain for the character who is carrying the container the `_Object` is in.

**Return Values:**

- `_FirstInventoryCharacterHolder`**:**
  - The GUIDSTRING of the character that has the `_Object`. Fails if no character can be found.

### Further Information

`_Object` can be either a character or an item.

### Full Definitions

`query GetFirstInventoryOwnerCharacter((GUIDSTRING)_Object, [out](GUIDSTRING)_FirstInventoryCharacterHolder)`

### Example(s)

```
IF
FlagSet((FLAG)DoSomethingToItemXOwner_00000000-0000-0000-0000-000000000000, _, _)
AND
GetFirstInventoryCharacterOwner(ItemX_00000000-0000-0000-0000-000000000000, _FirstInventoryCharacterHolder)
THEN
//Do whatever you want to the character that is the _FirstInventoryCharacterHolder
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetFirstInventoryOwnerCharacter)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetFirstInventoryOwnerCharacter)
- [Source](https://docs.baldursgate3.game/index.php?title=GetFirstInventoryOwnerCharacter)
