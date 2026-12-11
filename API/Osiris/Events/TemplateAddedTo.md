### Description

Thrown when an entity that has a root template is added to another entity's inventory.

##### Parameters

- `_ObjectTemplate`: the root template of the entity that was added.
- `_Object`: the entity that was added.
- `_InventoryHolder`: the entity to whose inventory it was added.
- `_AddType`: the type of addition to the inventory (Regular/Treasure/TradeTreasure). Options for `_AddType` are:
  - `TradeTreasure` - means it got added as part of a call to `GenerateTreasure` from story (based on the trade treasure specified in the side bar)
  - `Treasure` - means it got added as part of generating a character/container's regular inventory based on its treasure table in the side bar
  - `Regular` - is all other cases (scripted calls to add something to an inventory, picking something up, etc)

### Further Information

Used if you want to look for a templated item. If you do not need to, you can use [AddedTo](AddedTo.md).

### Full Definitions

`event TemplateAddedTo((ROOT)_ObjectTemplate, (GUIDSTRING)_Object, (GUIDSTRING)_InventoryHolder, (STRING)_AddType)`

### Example(s)

```
IF
TemplateAddedTo(_Template, _, _Player, _)
AND
DB_BasementToyRoots(_Template)
AND
DB_Players((CHARACTER)_Player)
AND
DB_InRegion(_Player, _Basement_SUB)
AND
QRY_OncePerUserAndNearbyPlayers(_Player, "PickedToyVoiceBark")
THEN
StartVoiceBark(_VB_PickedBasementToy, _Player);
```

### See Also

- [AddedTo](AddedTo.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TemplateAddedTo)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TemplateAddedTo)
- [Source](https://docs.baldursgate3.game/index.php?title=TemplateAddedTo)
