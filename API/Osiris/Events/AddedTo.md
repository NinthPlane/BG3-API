### Description

Thrown when an entity is added to another entity's inventory.

##### Parameters

- `_Object`: the entity that was added.
- `_InventoryHolder`: the entity to whose inventory it was added.
- `_AddType`: the type of addition to the inventory (Regular/Treasure/TradeTreasure). Options for `_AddType` are:
  - `TradeTreasure` - means it got added as part of a call to `GenerateTreasure` from story (based on the trade treasure specified in the side bar)
  - `Treasure` - means it got added as part of generating a character/container's regular inventory based on its treasure table in the side bar
  - `Regular` - is all other cases (scripted calls to add something to an inventory, picking something up, ...)

### Further Information

For a specific item. If you want to check a broader template, use [TemplateAddedTo](TemplateAddedTo.md).

### Full Definitions

`event AddedTo((GUIDSTRING)_Object, (GUIDSTRING)_InventoryHolder, (STRING)_AddType)`

### Example(s)

```
IF
AddedTo(_OwlBear_Egg,(CHARACTER)_Player, _)
AND
DB_Players(_Player)
AND
NOT DB_PermaDefeated(_OwlBear)
AND
QRY_OnlyOnce("EggPickedUp")
THEN
SetFlag((FLAG)_OwlBear_EggPickedInCombat, NULL_00000000-0000-0000-0000-000000000000, 0);
StartVoiceBark((VOICEBARKRESOURCE)_VB_EggPickedUp,_Player);
```

### See Also

- [TemplateAddedTo](TemplateAddedTo.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AddedTo)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AddedTo)
- [Source](https://docs.baldursgate3.game/index.php?title=AddedTo)
