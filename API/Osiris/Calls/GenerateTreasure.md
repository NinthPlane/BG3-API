### Description

Generates treasure from the `_TreasureID` treasure table and puts the item(s) generated in the `_InventoryHolder`**'**s inventory.

### Further Information

- If the **`_Level`** is greater than or equal to 0, it will be used to generate treasure.
- If the **`_Level`** is less than 0, if the item is set (in the sidebar) to *Use Party Level For Treasure*, the highest level in the **`_Character`** 's party is used.
- If the **`_Level`** is less than 0, and *Use Party Level For Treasure* is false, the item's *Treasure Level* setting is used.
- If the *Treasure Level* setting is also less than 0, the level of the nearest character is used.
- This adds the contents of the treasure to whatever is already inside the item's inventory. If it has a treasure table defined in the sidebar, it will get both. The treasure defined in the sidebar is generated whenever the first of the following occurs:
  - The item is destroyed
  - The item is used (e.g. opened)
  - The item is picked up
  - The item is unlocked
  - The item is moved
  - Something is added to the item's inventory (this can happen if an item is added e.g. through Story).

### Full Definitions

`call GenerateTreasure((GUIDSTRING)_InventoryHolder, (STRING)_TreasureID, (INTEGER)_Level, (CHARACTER)_Finder)`

### Example(s)

```
IF
AttackedByObject(ITEMGUID)_SnoozingAdventurerChest, _Player, _, _,_)
AND
CharacterGetLevel((CHARACTERGUID)_Player, _Level)
AND
NOT DB_OnlyOnce("_SnoozingAdventurerChest_Attacked")
THEN
GenerateTreasure(ITEMGUID)_SnoozingAdventurerChest, "RewardMedium", _Level, (CHARACTERGUID)_Player);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GenerateTreasure)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GenerateTreasure)
- [Source](https://docs.baldursgate3.game/index.php?title=GenerateTreasure)
