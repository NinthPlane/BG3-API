### Description

Returns the first found `_Entity` with a given `_Tags` in the `_InventoryHolder`’s inventory.

**Return Values:**

- `_Entity`**:**
  - The **GUIDSTRING** of the first found object that matches the `_Tags`.

### Further Information

`_Tags` is expecting a string tag expression and may include multiple Tags to check for. For example, the string “APPLE && PEAR” will return the first item it finds that has either the tag APPLE or PEAR.

`_InventoryHolder` can be either a character or an item.

### Full Definitions

`query GetByTagInInventory((STRING)_Tags, (GUIDSTRING)_InventoryHolder, [out](GUIDSTRING)_Entity)`

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetByTagInInventory)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetByTagInInventory)
- [Source](https://docs.baldursgate3.game/index.php?title=GetByTagInInventory)
